(function () {
	window.SubwayBuilderAPI.trains.modifyTrainType('heavy-metro', {
		name: 'BART D/E',
		description: 'BART Fleet of the Future Rolling Stock, introduced from 2012 onward.',
		stats: {
			maxSpeed: 36.11,
			maxAcceleration: 1.34,
			accelerationCurve: { a0: 1.34, a1: 1.34, v1: 10.5, v2: 21.2, exponent: 2},
			maxDeceleration: 1.34,
			maxLateralAcceleration: 1.63,
			minTurnRadius: 45,
			minStationTurnRadius: 800,
			parallelTrackSpacing: 3.94,
			trackClearance: 1.95,
			minCars: 2,
			maxCars: 10,
			carsPerCarSet: 1,
			capacityPerCar: 238,
			seatsPerCar: 54,
			doorsPerCarPerSide: 3,
			carLength: 21.34,
			trainWidth: 3.2,
			minStationLength: 100,
			maxStationLength: 200,
			carCost: 2_185_000,
			baseTrackCost: 55_000,
			baseStationCost: 87_200_000,
			trainOperationalCostPerHour: 195,
			carOperationalCostPerHour: 25.5,
			trackMaintenanceCostPerMeter: 300,
			stationMaintenanceCostPerYear: 320,
			stopTimeSeconds: 20,
			tphLimit: 30,
		},
		appearance: {bodyColor: '#CFD4D9', couplerWidthMultiplier: 2},
	});
	indow.SubwayBuilderAPI.trains.modifyTrainType('commuter-rail', {
		name: 'Stadler KISS EMU',
		description: 'Bilevel EMU for longer distances, based on the recent Caltrain upgrade, they can only run on electrified tracks.',
		stats: {
			maxSpeed: 49.17,
			maxAcceleration: 1.01,
			accelerationCurve: { a0: 1.01, a1: 1.01, v1: 15.57, v2: 15.57, exponent: 1.2},
			stopTimeSeconds: 50,
			minCars: 7,
			maxCars: 14,
			carsPerCarSet: 7,
			capacityPerCar: 240,
			seatsPerCar: 96,
			doorsPerCarPerSide: 2,
			carLength: 26.08,
			trainWidth: 3,
			minStationLength: 187,
			maxStationLength: 370,
			carCost: 4_500_000,
			trainOperationalCostPerHour: 620,
			carOperationalCostPerHour: 52,
			baseTrackCost: 35_000,
			baseStationCost: 60_000_000,
			tphLimit: 32,
		},
		appearance: {roofStyle: 'boxy', couplerWidthMultiplier: 2},
	});

e-bart
ace
smart
VTA LRT?
amtrak zephyr
amtrak coast starlight
capital corridor
san joaquins (gold digger)

	window.SubwayBuilderAPI.trains.modifyTrainType('commuter-rail-diesel', {
		name: 'BiLevel Diesel Commuter Rail',
		description: 'Diesel Commuter for longer distances with 2-levels passenger cars. These trains can run on electrified track but lack the faster acceleration of electrified trains.',
		stats: {
			maxSpeed: 40.23,
			stopTimeSeconds: 60,
			doorsPerCarPerSide: 2,
			seatsPerCar: 135,
			capacityPerCar: 225,
			carCost: 3_600_000,
			carOperationalCostPerHour: 45,
		},
		appearance: {roofStyle: 'boxy'},
	});
	window.SubwayBuilderAPI.trains.registerTrainType({
		id: "agt"
		name: "Doppelmayr Cable Car",
		description: "Automatic guideway transit cable-hauled for the Oakland Airport.",
		stats: {
			maxSpeed: 13.33,
			maxAcceleration: 1.34,
            accelerationCurve: { a0: 1.35, a1: 1.35, v1: 10, v2: 12.1, exponent: 1.4},
            maxDeceleration: 1.34,
            maxLateralAcceleration: 1.63,
            maxSlopePercentage: 10,
            stopTimeSeconds: 15,
            turnaroundTimeSeconds: 10,
            minTurnRadius: 25,
            parallelTrackSpacing: 3.7,
            trackClearance: 1,
            minStationTurnRadius: 70,
            maxSpeedLocalStation: 13.88,
            minCars: 2,
            maxCars: 4,
            carsPerCarSet: 2,
            capacityPerCar: 100,
            carLength: 11.9,
            trainWidth: 3.1,
            carCost: 2_000_000,
            minStationLength: 26,
            maxStationLength: 54,
            baseTrackCost: 22_000,
            baseStationCost: 6_000_000,
            trainOperationalCostPerHour: 130,
            carOperationalCostPerHour: 12,
            trackMaintenanceCostPerMeter: 180,
            stationMaintenanceCostPerYear: 200000,
            tphLimit: 60,
        },
        appearance: {roofStyle: 'boxy', catenary: false},
        allowAtGradeCrossing: false,
        allowGradeCrossing: false,
        maxOverpassSpan: 150
    });
})();
