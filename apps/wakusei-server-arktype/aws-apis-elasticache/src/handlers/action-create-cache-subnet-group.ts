import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      CacheSubnetGroupName: type('string'),
      CacheSubnetGroupDescription: type('string'),
      SubnetIds: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
      ),
      Action: type("'CreateCacheSubnetGroup'"),
      Version: type("'2015-02-02'"),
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
  .input(type({ Action: type("'CreateCacheSubnetGroup'"), Version: type("'2015-02-02'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
