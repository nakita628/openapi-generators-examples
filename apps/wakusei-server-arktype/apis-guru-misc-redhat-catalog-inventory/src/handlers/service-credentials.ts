import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ id: type('string').and(/^\d+$/) }))
  .output(ServiceCredentialSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
