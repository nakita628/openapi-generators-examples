import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const vehiclesRouter = t.router({
  getVehicles: t.procedure
    .input(
      v.partial(
        v.object({ 'field[]': v.array(v.lazy(() => Paths1vehicles1VehicleIdGetParameters1)) }),
      ),
    )
    .output(v.array(Paths1vehicles1VehicleIdGetResponses200ContentApplication1jsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVehiclesVehicleId: t.procedure
    .input(
      v.object({
        vehicleId: v.pipe(v.string(), v.minCodePoints(1)),
        'field[]': v.optional(
          v.array(
            v.picklist([
              'smartChargingPolicy',
              'chargeState',
              'location',
              'information',
              'odometer',
            ]),
          ),
        ),
      }),
    )
    .output(
      v.object({
        chargeState: v.optional(
          Paths1vehicles1VehicleId1chargeStateGetResponses200ContentApplication1jsonSchema,
        ),
        chargingLocationId: v.pipe(
          v.string(),
          v.description(
            'Id of the charging location the vehicle is currently positioned at (if any)',
          ),
          v.metadata({ examples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'] }),
        ),
        id: v.pipe(v.string(), v.description('Vehicle ID')),
        information: v.optional(
          Paths1vehicles1VehicleId1informationGetResponses200ContentApplication1jsonSchema,
        ),
        isReachable: v.pipe(v.boolean(), v.description('Is the vehicle currently reachable?')),
        lastSeen: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('The last time vehicle was successfully communicated with'),
        ),
        location: v.optional(
          Paths1vehicles1VehicleId1locationGetResponses200ContentApplication1jsonSchema,
        ),
        odometer: v.optional(
          Paths1vehicles1VehicleId1odometerGetResponses200ContentApplication1jsonSchema,
        ),
        smartChargingPolicy: v.optional(
          Paths1vehicles1VehicleId1smartChargingPolicyPutRequestBodyContentApplication1jsonSchema,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVehiclesVehicleIdChargeState: t.procedure
    .output(
      v.partial(
        v.object({
          batteryCapacity: v.pipe(
            v.pipe(v.number(), v.minValue(0)),
            v.description(
              "Vehicle's maximum physical battery capacity in kWh. This number slowly decreases/degrades over time.",
            ),
            v.metadata({ examples: [73.21] }),
          ),
          batteryLevel: v.pipe(
            v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
            v.description('Remaining battery in percent'),
            v.metadata({ examples: ['38'] }),
          ),
          chargeLimit: v.pipe(
            v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
            v.description('Charge limit, as a percent of `batteryCapacity`.'),
            v.metadata({ examples: [80] }),
          ),
          chargeRate: v.pipe(
            v.pipe(v.number(), v.minValue(0)),
            v.description(
              'The current charge rate in kW.\n\nThis property is only available when the vehicle is charging, and is `null` any other time.',
            ),
            v.metadata({ examples: [40.1] }),
          ),
          chargeTimeRemaining: v.pipe(
            v.number(),
            v.description(
              'Estimated time until the current charging intent is completed, in minutes.\n\nThis property is only available when the vehicle is charging, and is `null` any other time.',
            ),
            v.metadata({ examples: [319] }),
          ),
          isCharging: v.pipe(
            v.boolean(),
            v.description('Current charging status of the vehicle'),
            v.metadata({ examples: [false] }),
          ),
          isChargingReasons: v.pipe(
            v.array(
              v.union([
                v.custom<{ override: true }>(
                  (input) =>
                    typeof input === 'object' &&
                    input !== null &&
                    !Array.isArray(input) &&
                    Object.keys(input).length === 1 &&
                    Object.hasOwn(input, 'override') &&
                    Reflect.get(input, 'override') === true,
                ),
                v.literal('DEFAULT'),
              ]),
            ),
            v.description(
              'Array of string constants that explain why the car is or is not charging. May contain multiple values.\n\n**Any:**\n- DEFAULT - the car is not being controlled by Enode\n\n**Not Charging:**\n- NOT_PLUGGED_IN - because the car is not plugged into a charger\n- FULLY_CHARGED - because the car is fully charged\n- MANUALLY_STOPPED - because the car has been manually commanded to stop charging\n- SMART_CHARGING_DELAY - because Smart Charging has identified an opportunity to delay charging until prices are lower\n\n**Charging:**\n- MANUALLY_STARTED - because the car has been manually commanded to start charging\n- SMART_CHARGING_ACTIVE - because Smart Charging has identified that this is an optimal time to charge\n- SMART_CHARGING_DEADLINE - because, regardless of price, charging must be active to meet the configured deadline',
            ),
            v.metadata({ examples: [['SMART_CHARGING_DELAY']] }),
          ),
          isPluggedIn: v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether the vehicle is connected to a charging box (regardless of whether it is actually charging)',
            ),
            v.metadata({ examples: [true] }),
          ),
          range: v.pipe(
            v.pipe(v.number(), v.minValue(0)),
            v.description('Estimated remaining kilometers'),
            v.metadata({ examples: ['127.5'] }),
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
      v.pipe(
        v.partial(
          v.object({
            brand: v.pipe(
              v.string(),
              v.description('Vehicle brand'),
              v.metadata({ examples: ['Tesla'] }),
            ),
            id: v.pipe(
              v.string(),
              v.description('Vehicle ID'),
              v.metadata({ examples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'] }),
            ),
            model: v.pipe(
              v.string(),
              v.description('Vehicle model'),
              v.metadata({ examples: ['Model S P85'] }),
            ),
            year: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Vehicle production year'),
              v.metadata({ examples: [2020] }),
            ),
          }),
        ),
        v.description('Descriptive information about the Vehicle'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVehiclesVehicleIdLocation: t.procedure
    .output(
      v.pipe(
        v.partial(
          v.object({
            lastUpdated: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('ISO8601 UTC timestamp of last received location'),
              v.metadata({ examples: ['2020-04-07T17:04:26Z'] }),
            ),
            latitude: v.pipe(
              v.number(),
              v.description('Latitude in degrees'),
              v.metadata({ examples: [59.911491] }),
            ),
            longitude: v.pipe(
              v.number(),
              v.description('Longitude in degrees'),
              v.metadata({ examples: [10.757933] }),
            ),
          }),
        ),
        v.description("Vehicle's GPS coordinates with timestamp"),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVehiclesVehicleIdOdometer: t.procedure
    .output(
      v.pipe(
        v.partial(
          v.object({
            distance: v.pipe(
              v.number(),
              v.description('Odometer in kilometers'),
              v.metadata({ examples: [24650] }),
            ),
            lastUpdated: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('ISO8601 UTC timestamp of last received odometer update'),
              v.metadata({ examples: ['2020-01-07T16:21:76Z'] }),
            ),
          }),
        ),
        v.description("Vehicle's odometer with timestamp"),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVehiclesVehicleIdSmartChargingPolicy: t.procedure
    .output(Paths1vehicles1VehicleId1smartChargingPolicyPutRequestBodyContentApplication1jsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVehiclesVehicleIdSmartChargingPolicy: t.procedure
    .input(
      v.object({
        vehicleId: v.pipe(v.string(), v.minCodePoints(1)),
        deadline: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\d{2}:\d{2}/)),
            v.description(
              'The deadline for fully charging the vehicle. Smart charging does not work without setting a deadline. The deadline is expressed as a time on a 24h clock in UTC',
            ),
            v.metadata({ examples: ['08:00'] }),
          ),
        ),
        isEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When enabled, this vehicle's charging status may be controlled by Smart Charging.",
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(Paths1vehicles1VehicleId1smartChargingPolicyPutRequestBodyContentApplication1jsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVehiclesVehicleIdWatch: t.procedure
    .input(
      v.object({
        vehicleId: v.pipe(v.string(), v.minCodePoints(1)),
        properties: v.optional(
          v.pipe(
            v.picklist([
              'BATTERY_LEVEL',
              'RANGE',
              'IS_PLUGGED_IN',
              'IS_CHARGING',
              'IS_CHARGING_REASONS',
              'LOCATION',
            ]),
            v.description('Array of vehicle properties to watch'),
            v.metadata({ examples: [['LOCATION', 'BATTERY_LEVEL']] }),
          ),
        ),
      }),
    )
    .output(Paths1vehicles1VehicleId1watchPostRequestBodyContentApplication1jsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
