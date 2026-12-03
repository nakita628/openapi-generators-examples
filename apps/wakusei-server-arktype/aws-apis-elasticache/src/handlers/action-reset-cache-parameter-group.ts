import { os } from '@orpc/server'
import { type } from 'arktype'
import { ParameterNameValueSchema } from '../components'

export const getActionResetCacheParameterGroup = os
  .route({
    method: 'GET',
    path: '/#Action=ResetCacheParameterGroup',
    description:
      'Modifies the parameters of a cache parameter group to the engine or system default value. You can reset specific parameters by submitting a list of parameter names. To reset the entire cache parameter group, specify the <code>ResetAllParameters</code> and <code>CacheParameterGroupName</code> parameters.',
    successDescription: 'Success',
  })
  .input(
    type({
      CacheParameterGroupName: type('string'),
      'ResetAllParameters?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ParameterNameValues?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(ParameterNameValueSchema).and('unknown')).array(),
      ),
      Action: type("'ResetCacheParameterGroup'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionResetCacheParameterGroup = os
  .route({
    method: 'POST',
    path: '/#Action=ResetCacheParameterGroup',
    description:
      'Modifies the parameters of a cache parameter group to the engine or system default value. You can reset specific parameters by submitting a list of parameter names. To reset the entire cache parameter group, specify the <code>ResetAllParameters</code> and <code>CacheParameterGroupName</code> parameters.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ResetCacheParameterGroup'"), Version: type("'2015-02-02'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
