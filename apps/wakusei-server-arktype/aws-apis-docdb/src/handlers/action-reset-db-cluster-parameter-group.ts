import { os } from '@orpc/server'
import { type } from 'arktype'
import { ParameterSchema } from '../components'

export const getActionResetDBClusterParameterGroup = os
  .route({
    method: 'GET',
    path: '/#Action=ResetDBClusterParameterGroup',
    description:
      '<p> Modifies the parameters of a cluster parameter group to the default value. To reset specific parameters, submit a list of the following: <code>ParameterName</code> and <code>ApplyMethod</code>. To reset the entire cluster parameter group, specify the <code>DBClusterParameterGroupName</code> and <code>ResetAllParameters</code> parameters. </p> <p> When you reset the entire group, dynamic parameters are updated immediately and static parameters are set to <code>pending-reboot</code> to take effect on the next DB instance reboot.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      DBClusterParameterGroupName: type('string'),
      'ResetAllParameters?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'Parameters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(ParameterSchema).and('unknown')).array(),
      ),
      Action: type("'ResetDBClusterParameterGroup'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionResetDBClusterParameterGroup = os
  .route({
    method: 'POST',
    path: '/#Action=ResetDBClusterParameterGroup',
    description:
      '<p> Modifies the parameters of a cluster parameter group to the default value. To reset specific parameters, submit a list of the following: <code>ParameterName</code> and <code>ApplyMethod</code>. To reset the entire cluster parameter group, specify the <code>DBClusterParameterGroupName</code> and <code>ResetAllParameters</code> parameters. </p> <p> When you reset the entire group, dynamic parameters are updated immediately and static parameters are set to <code>pending-reboot</code> to take effect on the next DB instance reboot.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ResetDBClusterParameterGroup'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
