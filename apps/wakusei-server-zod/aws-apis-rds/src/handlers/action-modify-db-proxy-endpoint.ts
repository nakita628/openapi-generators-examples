import { os } from '@orpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

export const getActionModifyDBProxyEndpoint = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyDBProxyEndpoint',
    description: 'Changes the settings for an existing DB proxy endpoint.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBProxyEndpointName: z
        .string()
        .regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/)
        .min(1)
        .max(63),
      NewDBProxyEndpointName: z
        .string()
        .regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/)
        .min(1)
        .max(63)
        .exactOptional(),
      VpcSecurityGroupIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        )
        .exactOptional(),
      Action: z.literal('ModifyDBProxyEndpoint'),
      Version: z.literal('2014-10-31'),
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
  .input(z.object({ Action: z.literal('ModifyDBProxyEndpoint'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
