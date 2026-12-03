import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ParameterGroupName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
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
      Action: v.literal('ResetClusterParameterGroup'),
      Version: v.literal('2012-12-01'),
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
    v.object({ Action: v.literal('ResetClusterParameterGroup'), Version: v.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
