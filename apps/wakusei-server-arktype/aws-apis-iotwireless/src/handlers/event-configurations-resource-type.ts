import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListEventConfigurationsResponseSchema } from '../components'

export const getEventConfigurationsResourceType = os
  .route({
    method: 'GET',
    path: '/event-configurations#resourceType',
    description: 'List event configurations where at least one event topic has been enabled.',
    successDescription: 'Success',
  })
  .input(
    type({
      resourceType: type("'SidewalkAccount' | 'WirelessDevice' | 'WirelessGateway'"),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 250')
        .describe('The maximum number of results to return in this operation.'),
      'nextToken?': type('string').narrow(
        (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
      ),
    }),
  )
  .output(ListEventConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
