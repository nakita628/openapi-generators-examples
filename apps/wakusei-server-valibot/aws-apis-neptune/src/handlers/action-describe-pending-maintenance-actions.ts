import { os } from '@orpc/server'
import * as v from 'valibot'
import { FilterSchema } from '../components'

export const getActionDescribePendingMaintenanceActions = os
  .route({
    method: 'GET',
    path: '/#Action=DescribePendingMaintenanceActions',
    description:
      'Returns a list of resources (for example, DB instances) that have at least one pending maintenance action.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ResourceIdentifier: v.optional(v.string()),
      Filters: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([FilterSchema, v.any()])),
        ),
      ),
      Marker: v.optional(v.string()),
      MaxRecords: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      Action: v.literal('DescribePendingMaintenanceActions'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribePendingMaintenanceActions = os
  .route({
    method: 'POST',
    path: '/#Action=DescribePendingMaintenanceActions',
    description:
      'Returns a list of resources (for example, DB instances) that have at least one pending maintenance action.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Action: v.literal('DescribePendingMaintenanceActions'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
