import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const vehiclesRouter = t.router({
  getVehicles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'field[]': Schema.optionalKey(
            Schema.Array(Schema.suspend(() => Paths1vehicles1VehicleIdGetParameters1)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(Paths1vehicles1VehicleIdGetResponses200ContentApplication1jsonSchema),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVehiclesVehicleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vehicleId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          'field[]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'smartChargingPolicy',
                'chargeState',
                'location',
                'information',
                'odometer',
              ]),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chargeState: Schema.optionalKey(
            Paths1vehicles1VehicleId1chargeStateGetResponses200ContentApplication1jsonSchema,
          ),
          chargingLocationId: Schema.String.annotate({
            description:
              'Id of the charging location the vehicle is currently positioned at (if any)',
            jsonSchemaExamples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'],
          }),
          id: Schema.String.annotate({ description: 'Vehicle ID' }),
          information: Schema.optionalKey(
            Paths1vehicles1VehicleId1informationGetResponses200ContentApplication1jsonSchema,
          ),
          isReachable: Schema.Boolean.annotate({
            description: 'Is the vehicle currently reachable?',
          }),
          lastSeen: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ description: 'The last time vehicle was successfully communicated with' }),
          location: Schema.optionalKey(
            Paths1vehicles1VehicleId1locationGetResponses200ContentApplication1jsonSchema,
          ),
          odometer: Schema.optionalKey(
            Paths1vehicles1VehicleId1odometerGetResponses200ContentApplication1jsonSchema,
          ),
          smartChargingPolicy: Schema.optionalKey(
            Paths1vehicles1VehicleId1smartChargingPolicyPutRequestBodyContentApplication1jsonSchema,
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVehiclesVehicleIdChargeState: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batteryCapacity: Schema.optionalKey(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
              description:
                "Vehicle's maximum physical battery capacity in kWh. This number slowly decreases/degrades over time.",
              jsonSchemaExamples: [73.21],
            }),
          ),
          batteryLevel: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ description: 'Remaining battery in percent', jsonSchemaExamples: ['38'] }),
          ),
          chargeLimit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({
              description: 'Charge limit, as a percent of `batteryCapacity`.',
              jsonSchemaExamples: [80],
            }),
          ),
          chargeRate: Schema.optionalKey(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
              description:
                'The current charge rate in kW.\n\nThis property is only available when the vehicle is charging, and is `null` any other time.',
              jsonSchemaExamples: [40.1],
            }),
          ),
          chargeTimeRemaining: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Estimated time until the current charging intent is completed, in minutes.\n\nThis property is only available when the vehicle is charging, and is `null` any other time.',
              jsonSchemaExamples: [319],
            }),
          ),
          isCharging: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Current charging status of the vehicle',
              jsonSchemaExamples: [false],
            }),
          ),
          isChargingReasons: Schema.optionalKey(
            Schema.Array(
              Schema.declare(
                (input: unknown): input is { override: true } | 'DEFAULT' =>
                  (typeof input === 'object' &&
                    input !== null &&
                    !Array.isArray(input) &&
                    Object.keys(input).length === 1 &&
                    Object.hasOwn(input, 'override') &&
                    Reflect.get(input, 'override') === true) ||
                  input === 'DEFAULT',
              ),
            ).annotate({
              description:
                'Array of string constants that explain why the car is or is not charging. May contain multiple values.\n\n**Any:**\n- DEFAULT - the car is not being controlled by Enode\n\n**Not Charging:**\n- NOT_PLUGGED_IN - because the car is not plugged into a charger\n- FULLY_CHARGED - because the car is fully charged\n- MANUALLY_STOPPED - because the car has been manually commanded to stop charging\n- SMART_CHARGING_DELAY - because Smart Charging has identified an opportunity to delay charging until prices are lower\n\n**Charging:**\n- MANUALLY_STARTED - because the car has been manually commanded to start charging\n- SMART_CHARGING_ACTIVE - because Smart Charging has identified that this is an optimal time to charge\n- SMART_CHARGING_DEADLINE - because, regardless of price, charging must be active to meet the configured deadline',
              jsonSchemaExamples: [['SMART_CHARGING_DELAY']],
            }),
          ),
          isPluggedIn: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether the vehicle is connected to a charging box (regardless of whether it is actually charging)',
              jsonSchemaExamples: [true],
            }),
          ),
          range: Schema.optionalKey(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
              description: 'Estimated remaining kilometers',
              jsonSchemaExamples: ['127.5'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVehiclesVehicleIdCharging: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getVehiclesVehicleIdInformation: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand: Schema.optionalKey(
            Schema.String.annotate({ description: 'Vehicle brand', jsonSchemaExamples: ['Tesla'] }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Vehicle ID',
              jsonSchemaExamples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'],
            }),
          ),
          model: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Vehicle model',
              jsonSchemaExamples: ['Model S P85'],
            }),
          ),
          year: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Vehicle production year',
              jsonSchemaExamples: [2020],
            }),
          ),
        }).annotate({ description: 'Descriptive information about the Vehicle' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVehiclesVehicleIdLocation: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lastUpdated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description: 'ISO8601 UTC timestamp of last received location',
              jsonSchemaExamples: ['2020-04-07T17:04:26Z'],
            }),
          ),
          latitude: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Latitude in degrees',
              jsonSchemaExamples: [59.911491],
            }),
          ),
          longitude: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Longitude in degrees',
              jsonSchemaExamples: [10.757933],
            }),
          ),
        }).annotate({ description: "Vehicle's GPS coordinates with timestamp" }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVehiclesVehicleIdOdometer: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          distance: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Odometer in kilometers',
              jsonSchemaExamples: [24650],
            }),
          ),
          lastUpdated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description: 'ISO8601 UTC timestamp of last received odometer update',
              jsonSchemaExamples: ['2020-01-07T16:21:76Z'],
            }),
          ),
        }).annotate({ description: "Vehicle's odometer with timestamp" }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVehiclesVehicleIdSmartChargingPolicy: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Paths1vehicles1VehicleId1smartChargingPolicyPutRequestBodyContentApplication1jsonSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVehiclesVehicleIdSmartChargingPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vehicleId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          deadline: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/\d{2}:\d{2}/)).annotate({
              description:
                'The deadline for fully charging the vehicle. Smart charging does not work without setting a deadline. The deadline is expressed as a time on a 24h clock in UTC',
              jsonSchemaExamples: ['08:00'],
            }),
          ),
          isEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "When enabled, this vehicle's charging status may be controlled by Smart Charging.",
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Paths1vehicles1VehicleId1smartChargingPolicyPutRequestBodyContentApplication1jsonSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVehiclesVehicleIdWatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vehicleId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          properties: Schema.optionalKey(
            Schema.Literals([
              'BATTERY_LEVEL',
              'RANGE',
              'IS_PLUGGED_IN',
              'IS_CHARGING',
              'IS_CHARGING_REASONS',
              'LOCATION',
            ]).annotate({
              description: 'Array of vehicle properties to watch',
              jsonSchemaExamples: [['LOCATION', 'BATTERY_LEVEL']],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Paths1vehicles1VehicleId1watchPostRequestBodyContentApplication1jsonSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
