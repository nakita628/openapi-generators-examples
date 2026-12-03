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

export const postPath = os
  .route({
    method: 'POST',
    path: '/path',
    tags: ['Create'],
    summary: 'Point-to-point path profile analysis (Tx to Rx)',
    description:
      'A path profile is a single link from A to B. It is much faster than an area calculation and can be used out to 300km. A basic request needs transmitter, receiver, antenna and output objects defined as a minimum. Model and environment options will enhance accuracy.',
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
        v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(24)), 'Link'),
        v.description('Site name'),
      ),
      transmitter: v.optional(TransmitterSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
