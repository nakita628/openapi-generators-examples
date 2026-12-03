import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      DBClusterParameterGroupName: z.string(),
      ResetAllParameters: z.stringbool().exactOptional(),
      Parameters: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(ParameterSchema, z.any())),
        )
        .exactOptional(),
      Action: z.literal('ResetDBClusterParameterGroup'),
      Version: z.literal('2014-10-31'),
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
    z.object({
      Action: z.literal('ResetDBClusterParameterGroup'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
