import { os } from '@orpc/server'
import { type } from 'arktype'
import { ParameterNameValueSchema } from '../components'

export const getActionModifyCacheParameterGroup = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyCacheParameterGroup',
    description:
      'Modifies the parameters of a cache parameter group. You can modify up to 20 parameters in a single request by submitting a list parameter name and value pairs.',
    successDescription: 'Success',
  })
  .input(
    type({
      CacheParameterGroupName: type('string'),
      ParameterNameValues: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(ParameterNameValueSchema).and('unknown')).array(),
      ),
      Action: type("'ModifyCacheParameterGroup'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyCacheParameterGroup = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyCacheParameterGroup',
    description:
      'Modifies the parameters of a cache parameter group. You can modify up to 20 parameters in a single request by submitting a list parameter name and value pairs.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ModifyCacheParameterGroup'"), Version: type("'2015-02-02'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
