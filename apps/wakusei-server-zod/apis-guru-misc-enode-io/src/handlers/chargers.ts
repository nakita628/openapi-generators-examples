import { os } from '@orpc/server'
import * as z from 'zod'

export const getChargers = os
  .route({
    method: 'GET',
    path: '/chargers',
    tags: ['Chargers'],
    summary: 'List Chargers',
    successDescription: 'Successful',
  })
  .input(
    z.object({
      'field[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['chargeState', 'location'])),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(Paths1chargers1ChargerIdGetResponses200ContentApplication1jsonSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChargersChargerId = os
  .route({
    method: 'GET',
    path: '/chargers/{chargerId}',
    tags: ['Chargers'],
    summary: 'Get Charger',
    successDescription: 'Successful',
  })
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
            .meta({ description: 'Charger ID', examples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'] })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChargersChargerIdCharging = os
  .route({
    method: 'POST',
    path: '/chargers/{chargerId}/charging',
    tags: ['Chargers'],
    summary: 'Control Charging',
    description: 'Instruct the charger to start or stop charging',
    successStatus: 204,
  })
  .input(
    z.object({
      chargerId: z.string().min(1),
      action: z
        .enum(['START', 'STOP'])
        .meta({ description: 'Charging action to perform', examples: ['START'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
