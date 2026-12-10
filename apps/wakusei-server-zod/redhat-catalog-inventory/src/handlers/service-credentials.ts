import { os } from '@orpc/server'
import * as z from 'zod'
import { ServiceCredentialSchema, ServiceCredentialsCollectionSchema } from '../components'

export const getServiceCredentials = os
  .route({
    method: 'GET',
    path: '/service_credentials',
    tags: ['ServiceCredential'],
    summary: 'List ServiceCredentials',
    description: 'Returns an array of ServiceCredential objects',
    successDescription: 'ServiceCredentials collection',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      filter: z
        .preprocess((val) => {
          if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
          const out = Object.entries(val).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : val
        }, z.object({}))
        .exactOptional(),
      sort_by: z
        .preprocess((val) => {
          if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
          const out = Object.entries(val).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : val
        }, z.object({}))
        .exactOptional(),
    }),
  )
  .output(ServiceCredentialsCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServiceCredentialsId = os
  .route({
    method: 'GET',
    path: '/service_credentials/{id}',
    tags: ['ServiceCredential'],
    summary: 'Show an existing ServiceCredential',
    description: 'Returns a ServiceCredential object',
    successDescription: 'ServiceCredential info',
  })
  .input(z.object({ id: z.string().regex(/^\d+$/) }))
  .output(ServiceCredentialSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
