import pytest
from app.domain import run_tool, run_analytics


def test_shopsphere_primary_tool():
    result = run_tool("reorder_point", {"averageDailySales":7,"supplierLeadDays":8,"safetyStock":20,"currentStock":45})
    assert isinstance(result, dict)
    assert result


def test_unknown_tool_is_rejected():
    with pytest.raises(ValueError):
        run_tool("unknown-tool", {})


def test_unknown_analytics_is_rejected():
    with pytest.raises(ValueError):
        run_analytics("unknown-action", {})


def test_project_analytics():
    result = run_analytics("demand-forecast", {"dailySales":[5,7,6,8,9,8,10,7,9],"window":7})
    assert result["window"] == 7
    assert result["forecastNext7Days"] > 0
