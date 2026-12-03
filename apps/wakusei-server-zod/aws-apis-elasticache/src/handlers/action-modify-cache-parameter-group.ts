import { os } from '@orpc/server'
import * as z from 'zod'
import { ParameterNameValueSchema } from '../components'

export const getActionModifyCacheParameterGroup = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyCacheParameterGroup',
    description:
      'Modifies the parameters of a cache parameter group. You can modify up to 20 parameters in a single request by submitting a list parameter name and value pairs.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      CacheParameterGroupName: z.string(),
      ParameterNameValues: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(ParameterNameValueSchema, z.any())),
      ),
      Action: z.literal('ModifyCacheParameterGroup'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyCacheParameterGroup = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyCacheParameterGroup',
    description:
      'Modifies the parameters of a cache parameter group. You can modify up to 20 parameters in a single request by submitting a list parameter name and value pairs.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('ModifyCacheParameterGroup'), Version: z.literal('2015-02-02') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
