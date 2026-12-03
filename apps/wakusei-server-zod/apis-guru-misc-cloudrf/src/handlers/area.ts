import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AntennaSchema,
  EnvironmentSchema,
  ModelSchema,
  OutputSchema,
  ReceiverSchema,
  TransmitterSchema,
} from '../components'

export const postArea = os
  .route({
    method: 'POST',
    path: '/area',
    tags: ['Create'],
    summary: 'Create a point-to-multipoint heatmap',
    description:
      "An area coverage assumes the same receiver height at all locations out to fixed radius (maximum 300km). Due to it's exhaustive processing it is the slowest of all the API calls. Speed can be improved significantly by adjusting the resolution 'res' parameter. A basic request needs transmitter, receiver, antenna and output objects defined as a minimum. Model and environment options will enhance accuracy.",
    successDescription: 'Request OK',
  })
  .input(
    z.object({
      antenna: AntennaSchema.exactOptional(),
      environment: EnvironmentSchema.exactOptional(),
      model: ModelSchema.exactOptional(),
      network: z
        .string()
        .min(1)
        .max(24)
        .default('Testing')
        .meta({ description: 'Network name/group' })
        .exactOptional(),
      output: OutputSchema.exactOptional(),
      receiver: ReceiverSchema.exactOptional(),
      site: z
        .string()
        .min(1)
        .max(24)
        .default('A1')
        .meta({ description: 'Site name' })
        .exactOptional(),
      transmitter: TransmitterSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
