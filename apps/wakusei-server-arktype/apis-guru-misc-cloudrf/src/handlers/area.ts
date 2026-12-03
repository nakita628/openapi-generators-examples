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
