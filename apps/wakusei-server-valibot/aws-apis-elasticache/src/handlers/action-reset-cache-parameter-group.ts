import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      CacheParameterGroupName: v.string(),
      ResetAllParameters: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ParameterNameValues: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([ParameterNameValueSchema, v.any()])),
        ),
      ),
      Action: v.literal('ResetCacheParameterGroup'),
      Version: v.literal('2015-02-02'),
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
  .input(
    v.object({ Action: v.literal('ResetCacheParameterGroup'), Version: v.literal('2015-02-02') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
