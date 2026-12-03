import { os } from '@orpc/server'
import * as z from 'zod'
import { ActionSchema, AlpnPolicyValueSchema, CertificateSchema } from '../components'

export const getActionModifyListener = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyListener',
    description:
      '<p>Replaces the specified properties of the specified listener. Any properties that you do not specify remain unchanged.</p> <p>Changing the protocol from HTTPS to HTTP, or from TLS to TCP, removes the security policy and default certificate properties. If you change the protocol from HTTP to HTTPS, or from TCP to TLS, you must add the security policy and default certificate properties.</p> <p>To add an item to a list, remove an item from a list, or update an item in a list, you must provide the entire list. For example, to add an action, specify a list with the current actions plus the new action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ListenerArn: z.string(),
      Port: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(65535),
        )
        .exactOptional(),
      Protocol: z.enum(['HTTP', 'HTTPS', 'TCP', 'TLS', 'UDP', 'TCP_UDP', 'GENEVE']).exactOptional(),
      SslPolicy: z.string().exactOptional(),
      Certificates: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(CertificateSchema),
        )
        .exactOptional(),
      DefaultActions: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ActionSchema),
        )
        .exactOptional(),
      AlpnPolicy: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AlpnPolicyValueSchema),
        )
        .exactOptional(),
      Action: z.literal('ModifyListener'),
      Version: z.literal('2015-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyListener = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyListener',
    description:
      '<p>Replaces the specified properties of the specified listener. Any properties that you do not specify remain unchanged.</p> <p>Changing the protocol from HTTPS to HTTP, or from TLS to TCP, removes the security policy and default certificate properties. If you change the protocol from HTTP to HTTPS, or from TCP to TLS, you must add the security policy and default certificate properties.</p> <p>To add an item to a list, remove an item from a list, or update an item in a list, you must provide the entire list. For example, to add an action, specify a list with the current actions plus the new action.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('ModifyListener'), Version: z.literal('2015-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
