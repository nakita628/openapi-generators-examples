import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      antenna: v.optional(AntennaSchema),
      environment: v.optional(EnvironmentSchema),
      model: v.optional(ModelSchema),
      network: v.pipe(
        v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(24)), 'Testing'),
        v.description('Network name/group'),
      ),
      output: v.optional(OutputSchema),
      receiver: v.optional(ReceiverSchema),
      site: v.pipe(
        v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(24)), 'A1'),
        v.description('Site name'),
      ),
      transmitter: v.optional(TransmitterSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
