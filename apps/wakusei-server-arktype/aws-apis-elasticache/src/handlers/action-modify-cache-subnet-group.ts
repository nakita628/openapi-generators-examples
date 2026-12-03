import { os } from '@orpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

export const getActionModifyCacheSubnetGroup = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyCacheSubnetGroup',
    description: 'Modifies an existing cache subnet group.',
    successDescription: 'Success',
  })
  .input(
    type({
      CacheSubnetGroupName: type('string'),
      'CacheSubnetGroupDescription?': type('string'),
      'SubnetIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      Action: type("'ModifyCacheSubnetGroup'"),
      Version: type("'2015-02-02'"),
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
  .input(type({ Action: type("'ModifyCacheSubnetGroup'"), Version: type("'2015-02-02'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
