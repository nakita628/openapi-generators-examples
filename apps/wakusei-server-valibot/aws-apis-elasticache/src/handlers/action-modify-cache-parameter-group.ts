import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      CacheParameterGroupName: v.string(),
      ParameterNameValues: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([ParameterNameValueSchema, v.any()])),
      ),
      Action: v.literal('ModifyCacheParameterGroup'),
      Version: v.literal('2015-02-02'),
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
    v.object({ Action: v.literal('ModifyCacheParameterGroup'), Version: v.literal('2015-02-02') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
