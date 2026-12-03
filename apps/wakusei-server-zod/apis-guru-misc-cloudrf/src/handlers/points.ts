import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AntennaSchema,
  EnvironmentSchema,
  ModelSchema,
  OutputSchema,
  PointSchema,
  ReceiverSchema,
  TransmitterSchema,
} from '../components'

export const postPoints = os
  .route({
    method: 'POST',
    path: '/points',
    tags: ['Create'],
    summary: 'Point-to-multipoint path profile analysis (Many Tx, one Rx)',
    description:
      'The points function tests many transmitters and one receiver and is designed for route analysis. A minimal request needs a transmitters array of (latitude,longitude,altitude) locations, antenna, receiver and output objects defined as a minimum. Model and environment options will enhance accuracy.',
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
      points: z.array(PointSchema).exactOptional(),
      receiver: ReceiverSchema.exactOptional(),
      site: z
        .string()
        .min(1)
        .max(24)
        .default('Points')
        .meta({ description: 'Site name' })
        .exactOptional(),
      transmitter: TransmitterSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
