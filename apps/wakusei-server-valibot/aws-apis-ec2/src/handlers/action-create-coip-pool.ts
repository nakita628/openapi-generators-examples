import { os } from '@orpc/server'
import * as v from 'valibot'
import { TagSpecificationSchema } from '../components'

export const getActionCreateCoipPool = os
  .route({
    method: 'GET',
    path: '/#Action=CreateCoipPool',
    description: ' Creates a pool of customer-owned IP (CoIP) addresses. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      LocalGatewayRouteTableId: v.string(),
      TagSpecification: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSpecificationSchema, v.any()])),
        ),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('CreateCoipPool'),
      Version: v.literal('2016-11-15'),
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
  .input(v.object({ Action: v.literal('CreateCoipPool'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
