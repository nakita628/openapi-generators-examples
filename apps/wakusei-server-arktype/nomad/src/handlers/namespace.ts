import { os } from '@orpc/server'
import { type } from 'arktype'
import { NamespaceCapabilitiesSchema, NamespaceSchema } from '../components'

export const postNamespace = os
  .route({ method: 'POST', path: '/namespace', tags: ['Namespaces'] })
  .input(
    type({
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNamespaceNamespaceName = os
  .route({ method: 'GET', path: '/namespace/{namespaceName}', tags: ['Namespaces'] })
  .input(
    type({
      namespaceName: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'wait?': type('string'),
      'stale?': type('string'),
      'prefix?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': type('string'),
    }),
  )
  .output(NamespaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNamespaceNamespaceName = os
  .route({ method: 'POST', path: '/namespace/{namespaceName}', tags: ['Namespaces'] })
  .input(
    type({
      namespaceName: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
      'Capabilities?': NamespaceCapabilitiesSchema,
      'CreateIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
      'Description?': type('string'),
      'Meta?': type({ '[string]': 'string' }),
      'ModifyIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
      'Name?': type('string'),
      'Quota?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNamespaceNamespaceName = os
  .route({ method: 'DELETE', path: '/namespace/{namespaceName}', tags: ['Namespaces'] })
  .input(
    type({
      namespaceName: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
