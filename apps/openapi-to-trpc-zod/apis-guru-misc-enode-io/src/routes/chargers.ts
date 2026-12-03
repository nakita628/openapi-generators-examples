import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const chargersRouter = t.router({
  getChargers: t.procedure
    .input(z.object({ 'field[]': z.array(z.enum(['chargeState', 'location'])).exactOptional() }))
    .output(z.array(Paths1chargers1ChargerIdGetResponses200ContentApplication1jsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChargersChargerId: t.procedure
    .input(z.object({ chargerId: z.string().min(1) }))
    .output(
      z.object({
        chargeState: z
          .object({
            chargeRate: z
              .number()
              .min(0)
              .meta({
                description:
                  'The current charge rate in kW.\n\nThis property is only available when the charger is actively charging a vehicle, and is `null` any other time.',
                examples: [40.1],
              })
              .exactOptional(),
            isCharging: z
              .boolean()
              .meta({ description: 'Current charging status', examples: [false] })
              .exactOptional(),
            isPluggedIn: z
              .boolean()
              .meta({
                description:
                  'Indicates whether the charger has a vehicle plugged into it (regardless of whether that vehicle is actually charging)',
                examples: [true],
              })
              .exactOptional(),
          })
          .exactOptional(),
        id: z.string().meta({ description: 'Charger ID' }).exactOptional(),
        information: z
          .object({
            brand: z
              .string()
              .meta({ description: 'Charger brand', examples: ['Easee'] })
              .exactOptional(),
            id: z
              .string()
              .meta({
                description: 'Charger ID',
                examples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'],
              })
              .exactOptional(),
            model: z
              .string()
              .meta({ description: 'Charger model', examples: ['Home'] })
              .exactOptional(),
            year: z
              .int()
              .meta({ description: 'Charger production year', examples: [2020] })
              .exactOptional(),
          })
          .meta({ description: 'Descriptive information about the Charger' })
          .exactOptional(),
        isReachable: z
          .boolean()
          .meta({ description: 'Is the charger currently reachable?' })
          .exactOptional(),
        lastSeen: z.iso
          .date()
          .meta({ description: 'The last time the charger was successfully communicated with' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChargersChargerIdCharging: t.procedure
    .input(
      z.object({
        chargerId: z.string().min(1),
        action: z
          .enum(['START', 'STOP'])
          .meta({ description: 'Charging action to perform', examples: ['START'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
