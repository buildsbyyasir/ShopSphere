import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcryptjs";
const prisma=new PrismaClient();
async function main(){
 const email="demo@shopsphere.local";
 const found=await prisma.user.findUnique({where:{email}});
 if(found){ console.log("Demo workspace already seeded."); return; }
 const org=await prisma.organization.create({data:{name:"ShopSphere Demo Workspace"}});
 const user=await prisma.user.create({data:{orgId:org.id,name:"Demo Owner",email,passwordHash:await bcrypt.hash("ChangeMe123!",12),role:"owner"}});
 const delegate=(prisma as any)["product"];
 await delegate.createMany({data:[{"title": "Everyday Canvas Tote", "status": "active", "priority": "normal", "description": "SKU: TOTE-001", "metadata": {}, "orgId": "__ORG_ID__"}, {"title": "Ceramic Desk Planter", "status": "active", "priority": "normal", "description": "SKU: HOME-142", "metadata": {}, "orgId": "__ORG_ID__"}, {"title": "Wool Travel Blanket", "status": "out_of_stock", "priority": "normal", "description": "SKU: TRVL-020", "metadata": {}, "orgId": "__ORG_ID__"}] .map((x:any)=>({...x,orgId:org.id}))});
 const rows=await delegate.findMany({where:{orgId:org.id},select:{id:true,title:true}});
 await prisma.activity.createMany({data:rows.map((row:any)=>({orgId:org.id,recordId:row.id,actorId:user.id,action:"seed.created",details:`Demo record: ${row.title}`}))});
 console.log("Seeded ShopSphere. Login: "+email+" / ChangeMe123!");
}
main().catch((e)=>{console.error(e);process.exit(1);}).finally(()=>prisma.$disconnect());
