import { os } from '@orpc/server'
import * as z from 'zod'
import { ListEventConfigurationsResponseSchema } from '../components'

export const getEventConfigurationsResourceType = os
  .route({
    method: 'GET',
    path: '/event-configurations#resourceType',
    description: 'List event configurations where at least one event topic has been enabled.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      resourceType: z.enum(['SidewalkAccount', 'WirelessDevice', 'WirelessGateway']),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(250),
        )
        .meta({ description: 'The maximum number of results to return in this operation.' })
        .exactOptional(),
      nextToken: z.string().max(4096).exactOptional(),
    }),
  )
  .output(ListEventConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
