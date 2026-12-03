import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      ResourceIdentifier: z.string().exactOptional(),
      Filters: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      Marker: z.string().exactOptional(),
      MaxRecords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Action: z.literal('DescribePendingMaintenanceActions'),
      Version: z.literal('2014-10-31'),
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
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribePendingMaintenanceActions'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
