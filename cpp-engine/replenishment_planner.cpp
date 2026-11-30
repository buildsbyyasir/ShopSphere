// Inventory replenishment planner for ShopSphere catalog operations.
// Inputs: on-hand units, average daily sales, supplier lead time (days), safety-stock days, target-cover days.
// Build: g++ -std=c++20 -O2 -Wall -Wextra -pedantic replenishment_planner.cpp -o replenishment_planner
// Run:   ./replenishment_planner 42 5.5 8 3 30
#include <algorithm>
#include <cmath>
#include <iomanip>
#include <iostream>

int main(int argc, char** argv) {
    if (argc != 6) {
        std::cerr << "Usage: replenishment_planner on_hand daily_sales lead_days safety_days target_cover_days\n";
        return 2;
    }
    try {
        const double onHand = std::stod(argv[1]), dailySales = std::stod(argv[2]);
        const double leadDays = std::stod(argv[3]), safetyDays = std::stod(argv[4]);
        const double coverDays = std::stod(argv[5]);
        if (onHand < 0 || dailySales < 0 || leadDays < 0 || safetyDays < 0 || coverDays < 0) {
            std::cerr << "All inputs must be non-negative\n"; return 2;
        }
        const double reorderPoint = dailySales * (leadDays + safetyDays);
        const double targetStock = dailySales * (leadDays + coverDays);
        const auto suggested = static_cast<long long>(std::ceil(std::max(0.0, targetStock - onHand)));
        std::cout << std::fixed << std::setprecision(2)
                  << "Reorder point: " << reorderPoint << " units"
                  << "\nTarget stock: " << targetStock << " units"
                  << "\nSuggested purchase quantity: " << suggested << " units"
                  << "\nReorder now: " << (onHand <= reorderPoint ? "yes" : "no") << '\n';
        return 0;
    } catch (...) { std::cerr << "Invalid numeric input\n"; return 2; }
}
