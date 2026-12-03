import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const vehiclesRouter = t.router({
  getVehicles: t.procedure
    .input(
      z.object({
        'field[]': z.array(z.lazy(() => Paths1vehicles1VehicleIdGetParameters1)).exactOptional(),
      }),
    )
    .output(z.array(Paths1vehicles1VehicleIdGetResponses200ContentApplication1jsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVehiclesVehicleId: t.procedure
    .input(
      z.object({
        vehicleId: z.string().min(1),
        'field[]': z
          .array(
            z.enum(['smartChargingPolicy', 'chargeState', 'location', 'information', 'odometer']),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        chargeState:
          Paths1vehicles1VehicleId1chargeStateGetResponses200ContentApplication1jsonSchema.exactOptional(),
        chargingLocationId: z
          .string()
          .meta({
            description:
              'Id of the charging location the vehicle is currently positioned at (if any)',
            examples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'],
          }),
        id: z.string().meta({ description: 'Vehicle ID' }),
        information:
          Paths1vehicles1VehicleId1informationGetResponses200ContentApplication1jsonSchema.exactOptional(),
        isReachable: z.boolean().meta({ description: 'Is the vehicle currently reachable?' }),
        lastSeen: z.iso
          .date()
          .meta({ description: 'The last time vehicle was successfully communicated with' }),
        location:
          Paths1vehicles1VehicleId1locationGetResponses200ContentApplication1jsonSchema.exactOptional(),
        odometer:
          Paths1vehicles1VehicleId1odometerGetResponses200ContentApplication1jsonSchema.exactOptional(),
        smartChargingPolicy:
          Paths1vehicles1VehicleId1smartChargingPolicyPutRequestBodyContentApplication1jsonSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVehiclesVehicleIdChargeState: t.procedure
    .output(
      z.object({
        batteryCapacity: z
          .number()
          .min(0)
          .meta({
            description:
              "Vehicle's maximum physical battery capacity in kWh. This number slowly decreases/degrades over time.",
            examples: [73.21],
          })
          .exactOptional(),
        batteryLevel: z
          .number()
          .min(0)
          .max(100)
          .meta({ description: 'Remaining battery in percent', examples: ['38'] })
          .exactOptional(),
        chargeLimit: z
          .number()
          .min(0)
          .max(100)
          .meta({ description: 'Charge limit, as a percent of `batteryCapacity`.', examples: [80] })
          .exactOptional(),
        chargeRate: z
          .number()
          .min(0)
          .meta({
            description:
              'The current charge rate in kW.\n\nThis property is only available when the vehicle is charging, and is `null` any other time.',
            examples: [40.1],
          })
          .exactOptional(),
        chargeTimeRemaining: z
          .number()
          .meta({
            description:
              'Estimated time until the current charging intent is completed, in minutes.\n\nThis property is only available when the vehicle is charging, and is `null` any other time.',
            examples: [319],
          })
          .exactOptional(),
        isCharging: z
          .boolean()
          .meta({ description: 'Current charging status of the vehicle', examples: [false] })
          .exactOptional(),
        isChargingReasons: z
          .array(z.union([z.strictObject({ override: z.literal(true) }), z.literal('DEFAULT')]))
          .meta({
            description:
              'Array of string constants that explain why the car is or is not charging. May contain multiple values.\n\n**Any:**\n- DEFAULT - the car is not being controlled by Enode\n\n**Not Charging:**\n- NOT_PLUGGED_IN - because the car is not plugged into a charger\n- FULLY_CHARGED - because the car is fully charged\n- MANUALLY_STOPPED - because the car has been manually commanded to stop charging\n- SMART_CHARGING_DELAY - because Smart Charging has identified an opportunity to delay charging until prices are lower\n\n**Charging:**\n- MANUALLY_STARTED - because the car has been manually commanded to start charging\n- SMART_CHARGING_ACTIVE - because Smart Charging has identified that this is an optimal time to charge\n- SMART_CHARGING_DEADLINE - because, regardless of price, charging must be active to meet the configured deadline',
            examples: [['SMART_CHARGING_DELAY']],
          })
          .exactOptional(),
        isPluggedIn: z
          .boolean()
          .meta({
            description:
              'Indicates whether the vehicle is connected to a charging box (regardless of whether it is actually charging)',
            examples: [true],
          })
          .exactOptional(),
        range: z
          .number()
          .min(0)
          .meta({ description: 'Estimated remaining kilometers', examples: ['127.5'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVehiclesVehicleIdCharging: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getVehiclesVehicleIdInformation: t.procedure
    .output(
      z
        .object({
          brand: z
            .string()
            .meta({ description: 'Vehicle brand', examples: ['Tesla'] })
            .exactOptional(),
          id: z
            .string()
            .meta({ description: 'Vehicle ID', examples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'] })
            .exactOptional(),
          model: z
            .string()
            .meta({ description: 'Vehicle model', examples: ['Model S P85'] })
            .exactOptional(),
          year: z
            .int()
            .meta({ description: 'Vehicle production year', examples: [2020] })
            .exactOptional(),
        })
        .meta({ description: 'Descriptive information about the Vehicle' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVehiclesVehicleIdLocation: t.procedure
    .output(
      z
        .object({
          lastUpdated: z.iso
            .date()
            .meta({
              description: 'ISO8601 UTC timestamp of last received location',
              examples: ['2020-04-07T17:04:26Z'],
            })
            .exactOptional(),
          latitude: z
            .number()
            .meta({ description: 'Latitude in degrees', examples: [59.911491] })
            .exactOptional(),
          longitude: z
            .number()
            .meta({ description: 'Longitude in degrees', examples: [10.757933] })
            .exactOptional(),
        })
        .meta({ description: "Vehicle's GPS coordinates with timestamp" }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVehiclesVehicleIdOdometer: t.procedure
    .output(
      z
        .object({
          distance: z
            .number()
            .meta({ description: 'Odometer in kilometers', examples: [24650] })
            .exactOptional(),
          lastUpdated: z.iso
            .date()
            .meta({
              description: 'ISO8601 UTC timestamp of last received odometer update',
              examples: ['2020-01-07T16:21:76Z'],
            })
            .exactOptional(),
        })
        .meta({ description: "Vehicle's odometer with timestamp" }),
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
      z.object({
        vehicleId: z.string().min(1),
        deadline: z
          .string()
          .regex(/\d{2}:\d{2}/)
          .meta({
            description:
              'The deadline for fully charging the vehicle. Smart charging does not work without setting a deadline. The deadline is expressed as a time on a 24h clock in UTC',
            examples: ['08:00'],
          })
          .exactOptional(),
        isEnabled: z
          .boolean()
          .meta({
            description:
              "When enabled, this vehicle's charging status may be controlled by Smart Charging.",
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(Paths1vehicles1VehicleId1smartChargingPolicyPutRequestBodyContentApplication1jsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVehiclesVehicleIdWatch: t.procedure
    .input(
      z.object({
        vehicleId: z.string().min(1),
        properties: z
          .enum([
            'BATTERY_LEVEL',
            'RANGE',
            'IS_PLUGGED_IN',
            'IS_CHARGING',
            'IS_CHARGING_REASONS',
            'LOCATION',
          ])
          .meta({
            description: 'Array of vehicle properties to watch',
            examples: [['LOCATION', 'BATTERY_LEVEL']],
          })
          .exactOptional(),
      }),
    )
    .output(Paths1vehicles1VehicleId1watchPostRequestBodyContentApplication1jsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
