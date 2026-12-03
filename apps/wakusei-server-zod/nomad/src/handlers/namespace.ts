import { os } from '@orpc/server'
import * as z from 'zod'
import { NamespaceCapabilitiesSchema, NamespaceSchema } from '../components'

export const postNamespace = os
  .route({ method: 'POST', path: '/namespace', tags: ['Namespaces'] })
  .input(
    z.object({
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNamespaceNamespaceName = os
  .route({ method: 'GET', path: '/namespace/{namespaceName}', tags: ['Namespaces'] })
  .input(
    z.object({
      namespaceName: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      wait: z.string().exactOptional(),
      stale: z.string().exactOptional(),
      prefix: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      next_token: z.string().exactOptional(),
    }),
  )
  .output(NamespaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNamespaceNamespaceName = os
  .route({ method: 'POST', path: '/namespace/{namespaceName}', tags: ['Namespaces'] })
  .input(
    z.object({
      namespaceName: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
      Capabilities: NamespaceCapabilitiesSchema.exactOptional(),
      CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
      Description: z.string().exactOptional(),
      Meta: z.record(z.string(), z.string()).exactOptional(),
      ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
      Name: z.string().exactOptional(),
      Quota: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNamespaceNamespaceName = os
  .route({ method: 'DELETE', path: '/namespace/{namespaceName}', tags: ['Namespaces'] })
  .input(
    z.object({
      namespaceName: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
