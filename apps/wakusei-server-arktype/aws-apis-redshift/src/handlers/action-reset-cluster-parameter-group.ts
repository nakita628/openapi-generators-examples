import { os } from '@orpc/server'
import { type } from 'arktype'
import { ParameterSchema } from '../components'

export const getActionResetClusterParameterGroup = os
  .route({
    method: 'GET',
    path: '/#Action=ResetClusterParameterGroup',
    description:
      'Sets one or more parameters of the specified parameter group to their default values and sets the source values of the parameters to "engine-default". To reset the entire parameter group specify the <i>ResetAllParameters</i> parameter. For parameter changes to take effect you must reboot any associated clusters. ',
    successDescription: 'Success',
  })
  .input(
    type({
      ParameterGroupName: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      'ResetAllParameters?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'Parameters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(ParameterSchema).and('unknown')).array(),
      ),
      Action: type("'ResetClusterParameterGroup'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionResetClusterParameterGroup = os
  .route({
    method: 'POST',
    path: '/#Action=ResetClusterParameterGroup',
    description:
      'Sets one or more parameters of the specified parameter group to their default values and sets the source values of the parameters to "engine-default". To reset the entire parameter group specify the <i>ResetAllParameters</i> parameter. For parameter changes to take effect you must reboot any associated clusters. ',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ResetClusterParameterGroup'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
