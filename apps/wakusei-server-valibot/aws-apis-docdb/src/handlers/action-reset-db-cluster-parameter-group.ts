import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      DBClusterParameterGroupName: v.string(),
      ResetAllParameters: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Parameters: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([ParameterSchema, v.any()])),
        ),
      ),
      Action: v.literal('ResetDBClusterParameterGroup'),
      Version: v.literal('2014-10-31'),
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
  .input(
    v.object({
      Action: v.literal('ResetDBClusterParameterGroup'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
