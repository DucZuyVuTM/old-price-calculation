package mirea.imcsp.models;

public class CreateRequest {
    private Integer scenarioNumber;
    private Double drillingRate;
    private Double oilPrice;
    private Double exchangeRate;

    public Integer getScenarioNumber() { return scenarioNumber; }
    public void setScenarioNumber(Integer v) { this.scenarioNumber = v; }

    public Double getDrillingRate() { return drillingRate; }
    public void setDrillingRate(Double v) { this.drillingRate = v; }

    public Double getOilPrice() { return oilPrice; }
    public void setOilPrice(Double v) { this.oilPrice = v; }

    // Keep getter/setter names consistent with the JSON field "exchangeRate"
    public Double getExchangeRate() { return exchangeRate; }
    public void setExchangeRate(Double v) { this.exchangeRate = v; }
}
