import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListEventConfigurationsResponseSchema } from '../components'

export const getEventConfigurationsResourceType = os
  .route({
    method: 'GET',
    path: '/event-configurations#resourceType',
    description: 'List event configurations where at least one event topic has been enabled.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      resourceType: v.picklist(['SidewalkAccount', 'WirelessDevice', 'WirelessGateway']),
      maxResults: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(250),
          ),
          v.description('The maximum number of results to return in this operation.'),
        ),
      ),
      nextToken: v.optional(v.pipe(v.string(), v.maxCodePoints(4096))),
    }),
  )
  .output(ListEventConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
