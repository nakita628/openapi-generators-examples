import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'antenna?': AntennaSchema,
      'environment?': EnvironmentSchema,
      'model?': ModelSchema,
      'network?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'))
        .describe('Network name/group'),
      'output?': OutputSchema,
      'points?': type(PointSchema).array(),
      'receiver?': ReceiverSchema,
      'site?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'))
        .describe('Site name'),
      'transmitter?': TransmitterSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
