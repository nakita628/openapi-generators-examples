import { os } from '@orpc/server'
import * as v from 'valibot'
import { NamespaceCapabilitiesSchema, NamespaceSchema } from '../components'

export const postNamespace = os
  .route({ method: 'POST', path: '/namespace', tags: ['Namespaces'] })
  .input(
    v.object({
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNamespaceNamespaceName = os
  .route({ method: 'GET', path: '/namespace/{namespaceName}', tags: ['Namespaces'] })
  .input(
    v.object({
      namespaceName: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      wait: v.optional(v.string()),
      stale: v.optional(v.string()),
      prefix: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      next_token: v.optional(v.string()),
    }),
  )
  .output(NamespaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNamespaceNamespaceName = os
  .route({ method: 'POST', path: '/namespace/{namespaceName}', tags: ['Namespaces'] })
  .input(
    v.object({
      namespaceName: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
      Capabilities: v.optional(NamespaceCapabilitiesSchema),
      CreateIndex: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      ),
      Description: v.optional(v.string()),
      Meta: v.optional(v.record(v.string(), v.string())),
      ModifyIndex: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      ),
      Name: v.optional(v.string()),
      Quota: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNamespaceNamespaceName = os
  .route({ method: 'DELETE', path: '/namespace/{namespaceName}', tags: ['Namespaces'] })
  .input(
    v.object({
      namespaceName: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
