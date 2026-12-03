import { os } from '@orpc/server'
import * as z from 'zod'
import { StringSchema, TagSchema } from '../components'

export const getActionCreateCacheSubnetGroup = os
  .route({
    method: 'GET',
    path: '/#Action=CreateCacheSubnetGroup',
    description:
      '<p>Creates a new cache subnet group.</p> <p>Use this parameter only when you are creating a cluster in an Amazon Virtual Private Cloud (Amazon VPC).</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      CacheSubnetGroupName: z.string(),
      CacheSubnetGroupDescription: z.string(),
      SubnetIds: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      ),
      Tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSchema, z.any())),
        )
        .exactOptional(),
      Action: z.literal('CreateCacheSubnetGroup'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateCacheSubnetGroup = os
  .route({
    method: 'POST',
    path: '/#Action=CreateCacheSubnetGroup',
    description:
      '<p>Creates a new cache subnet group.</p> <p>Use this parameter only when you are creating a cluster in an Amazon Virtual Private Cloud (Amazon VPC).</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('CreateCacheSubnetGroup'), Version: z.literal('2015-02-02') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
