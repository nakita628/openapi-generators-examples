import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filter?': type('unknown').pipe((data) => {
        if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
        const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
          const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
          return name === undefined ? acc : { ...acc, [name]: value }
        }, {})
        return Object.keys(out).length > 0 ? out : data
      }, type({})),
      'sort_by?': type('unknown').pipe((data) => {
        if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
        const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
          const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
          return name === undefined ? acc : { ...acc, [name]: value }
        }, {})
        return Object.keys(out).length > 0 ? out : data
      }, type({})),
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
  .input(type({ id: type('string').and(/^\d+$/) }))
  .output(ServiceCredentialTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
