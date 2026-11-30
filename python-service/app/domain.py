from typing import Any

def _n(d,k):
    try:v=float(d[k])
    except (KeyError,TypeError,ValueError):raise ValueError(f"{k} must be a valid number.")
    if v<0:raise ValueError(f"{k} cannot be negative.")
    return v

def run_tool(tool:str,data:dict[str,Any])->dict[str,Any]:
    if tool!="reorder_point":raise ValueError("Unknown tool.")
    daily=_n(data,"averageDailySales"); lead=_n(data,"supplierLeadDays"); safety=_n(data,"safetyStock"); stock=_n(data,"currentStock")
    point=daily*lead+safety
    return {"reorderPoint":round(point,2),"currentStock":stock,"suggestedOrderQuantity":round(max(0,point-stock),2),"reorderNow":stock<=point,"daysOfCover":round(stock/daily,1) if daily else None}

def run_analytics(action:str,data:dict[str,Any])->dict[str,Any]:
    if action!="demand-forecast":raise ValueError("Unknown analytics action.")
    sales=[float(x) for x in data.get("dailySales",[])]
    if not sales or any(x<0 for x in sales):raise ValueError("dailySales must contain non-negative values.")
    window=max(1,min(int(data.get("window",7)),len(sales))); avg=sum(sales[-window:])/window
    return {"window":window,"averageDailyDemand":round(avg,2),"forecastNext7Days":round(avg*7,2),"method":"Trailing moving average; this is a baseline forecast, not a seasonal model."}
