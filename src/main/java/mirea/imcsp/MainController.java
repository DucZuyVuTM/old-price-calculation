package mirea.imcsp;

import com.anylogic.engine.Engine;
import mirea.imcsp.models.CreateRequest;
import org.springframework.web.bind.annotation.*;
import pr11.CustomExperiment;
import pr11.Main;

import java.util.Calendar;
import java.util.Date;
import java.util.Map;

@RestController
@CrossOrigin("*")
@RequestMapping("/api/model")
public class MainController {

    @PostMapping
    public Map<String, String> runModel(@RequestBody CreateRequest request) {
        // Experiment + engine that drives the simulation
        CustomExperiment experiment = new CustomExperiment(null);
        Engine engine = experiment.createEngine();

        // Root agent of the model
        Main main = new Main(engine, null, null);
        main.setParametersToDefaultValues();

        engine.start(main);

        // Model parameters: Сценарий and Темп_бурения are int, so cast
        main.Сценарий = request.getScenarioNumber();
        main.Темп_бурения = request.getDrillingRate().intValue();
        main.Цена_на_нефть = request.getOilPrice();
        main.Курс_доллара = request.getExchangeRate();

        // Run 30 years in accelerated (non-real-time) mode
        engine.setStartDate(new Date());
        Calendar calendar = Calendar.getInstance();
        calendar.add(Calendar.YEAR, 30);
        engine.setStopDate(calendar.getTime());
        engine.setRealTimeMode(false);

        engine.runFast();
        engine.stop();

        return Map.of("message", "Model worked successfully!");
    }
}
