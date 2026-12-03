import { os } from '@orpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

export const getActionModifyCacheSubnetGroup = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyCacheSubnetGroup',
    description: 'Modifies an existing cache subnet group.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      CacheSubnetGroupName: z.string(),
      CacheSubnetGroupDescription: z.string().exactOptional(),
      SubnetIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      Action: z.literal('ModifyCacheSubnetGroup'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyCacheSubnetGroup = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyCacheSubnetGroup',
    description: 'Modifies an existing cache subnet group.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('ModifyCacheSubnetGroup'), Version: z.literal('2015-02-02') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
