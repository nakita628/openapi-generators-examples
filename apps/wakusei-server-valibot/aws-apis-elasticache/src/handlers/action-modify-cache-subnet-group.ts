import { os } from '@orpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

export const getActionModifyCacheSubnetGroup = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyCacheSubnetGroup',
    description: 'Modifies an existing cache subnet group.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CacheSubnetGroupName: v.string(),
      CacheSubnetGroupDescription: v.optional(v.string()),
      SubnetIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
      ),
      Action: v.literal('ModifyCacheSubnetGroup'),
      Version: v.literal('2015-02-02'),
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
    v.object({ Action: v.literal('ModifyCacheSubnetGroup'), Version: v.literal('2015-02-02') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
