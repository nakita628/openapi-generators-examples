import { os } from '@orpc/server'
import * as z from 'zod'
import { ParameterSchema } from '../components'

export const getActionResetDBParameterGroup = os
  .route({
    method: 'GET',
    path: '/#Action=ResetDBParameterGroup',
    description:
      'Modifies the parameters of a DB parameter group to the engine/system default value. To reset specific parameters, provide a list of the following: <code>ParameterName</code> and <code>ApplyMethod</code>. To reset the entire DB parameter group, specify the <code>DBParameterGroup</code> name and <code>ResetAllParameters</code> parameters. When resetting the entire group, dynamic parameters are updated immediately and static parameters are set to <code>pending-reboot</code> to take effect on the next DB instance restart or <code>RebootDBInstance</code> request.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBParameterGroupName: z.string(),
      ResetAllParameters: z.stringbool().exactOptional(),
      Parameters: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(ParameterSchema, z.any())),
        )
        .exactOptional(),
      Action: z.literal('ResetDBParameterGroup'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionResetDBParameterGroup = os
  .route({
    method: 'POST',
    path: '/#Action=ResetDBParameterGroup',
    description:
      'Modifies the parameters of a DB parameter group to the engine/system default value. To reset specific parameters, provide a list of the following: <code>ParameterName</code> and <code>ApplyMethod</code>. To reset the entire DB parameter group, specify the <code>DBParameterGroup</code> name and <code>ResetAllParameters</code> parameters. When resetting the entire group, dynamic parameters are updated immediately and static parameters are set to <code>pending-reboot</code> to take effect on the next DB instance restart or <code>RebootDBInstance</code> request.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('ResetDBParameterGroup'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
