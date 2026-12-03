import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeVcenterClientsResponseSchema } from '../components'

export const getDescribeVcenterClients = os
  .route({
    method: 'GET',
    path: '/DescribeVcenterClients',
    description: 'Returns a list of the installed vCenter clients.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      nextToken: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048))),
    }),
  )
  .output(DescribeVcenterClientsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
