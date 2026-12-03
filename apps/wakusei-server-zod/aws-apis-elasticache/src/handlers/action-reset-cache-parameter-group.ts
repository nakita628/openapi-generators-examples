import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      CacheParameterGroupName: z.string(),
      ResetAllParameters: z.stringbool().exactOptional(),
      ParameterNameValues: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(ParameterNameValueSchema, z.any())),
        )
        .exactOptional(),
      Action: z.literal('ResetCacheParameterGroup'),
      Version: z.literal('2015-02-02'),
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
    z.object({ Action: z.literal('ResetCacheParameterGroup'), Version: z.literal('2015-02-02') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
