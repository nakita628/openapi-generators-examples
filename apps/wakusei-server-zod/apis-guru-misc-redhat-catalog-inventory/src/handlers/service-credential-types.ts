import { os } from '@orpc/server'
import * as z from 'zod'
import { ServiceCredentialTypeSchema, ServiceCredentialTypesCollectionSchema } from '../components'

export const getServiceCredentialTypes = os
  .route({
    method: 'GET',
    path: '/service_credential_types',
    tags: ['ServiceCredentialType'],
    summary: 'List ServiceCredentialTypes',
    description: 'Returns an array of ServiceCredentialType objects',
    successDescription: 'ServiceCredentialTypes collection',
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
  .output(ServiceCredentialTypesCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServiceCredentialTypesId = os
  .route({
    method: 'GET',
    path: '/service_credential_types/{id}',
    tags: ['ServiceCredentialType'],
    summary: 'Show an existing ServiceCredentialType',
    description: 'Returns a ServiceCredentialType object',
    successDescription: 'ServiceCredentialType info',
  })
  .input(z.object({ id: z.string().regex(/^\d+$/) }))
  .output(ServiceCredentialTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
