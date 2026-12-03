import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'antenna?': AntennaSchema,
      'environment?': EnvironmentSchema,
      'model?': ModelSchema,
      'network?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'))
        .describe('Network name/group'),
      'output?': OutputSchema,
      'receiver?': ReceiverSchema,
      'site?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'))
        .describe('Site name'),
      'transmitter?': TransmitterSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
