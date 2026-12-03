import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      ParameterGroupName: z.string().max(2147483647),
      ResetAllParameters: z.stringbool().exactOptional(),
      Parameters: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(ParameterSchema, z.any())),
        )
        .exactOptional(),
      Action: z.literal('ResetClusterParameterGroup'),
      Version: z.literal('2012-12-01'),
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
  .input(
    z.object({ Action: z.literal('ResetClusterParameterGroup'), Version: z.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
