import { os } from '@orpc/server'
import * as z from 'zod'
import { TagSpecificationSchema } from '../components'

export const getActionCreateCoipPool = os
  .route({
    method: 'GET',
    path: '/#Action=CreateCoipPool',
    description: ' Creates a pool of customer-owned IP (CoIP) addresses. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      LocalGatewayRouteTableId: z.string(),
      TagSpecification: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSpecificationSchema, z.any())),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('CreateCoipPool'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateCoipPool = os
  .route({
    method: 'POST',
    path: '/#Action=CreateCoipPool',
    description: ' Creates a pool of customer-owned IP (CoIP) addresses. ',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CreateCoipPool'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
