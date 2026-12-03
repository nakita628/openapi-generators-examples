import { os } from '@orpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

export const getActionModifyDBProxyEndpoint = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyDBProxyEndpoint',
    description: 'Changes the settings for an existing DB proxy endpoint.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DBProxyEndpointName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/),
        v.minCodePoints(1),
        v.maxCodePoints(63),
      ),
      NewDBProxyEndpointName: v.optional(
        v.pipe(
          v.string(),
          v.regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/),
          v.minCodePoints(1),
          v.maxCodePoints(63),
        ),
      ),
      VpcSecurityGroupIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StringSchema),
        ),
      ),
      Action: v.literal('ModifyDBProxyEndpoint'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyDBProxyEndpoint = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyDBProxyEndpoint',
    description: 'Changes the settings for an existing DB proxy endpoint.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('ModifyDBProxyEndpoint'), Version: v.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
