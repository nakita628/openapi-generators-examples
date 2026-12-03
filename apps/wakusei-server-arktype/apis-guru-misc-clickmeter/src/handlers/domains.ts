import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ApiCoreDtoDomainsDomainSchema,
  ApiCoreResponsesCountResponceSchema,
  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ApiCoreResponsesEntityUriSystemInt64Schema,
} from '../components'

export const getDomains = os
  .route({
    method: 'GET',
    path: '/domains',
    tags: ['Domains'],
    summary: 'Retrieve a list of domains',
  })
  .input(
    type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'type?': type("'system' | 'go' | 'personal' | 'dedicated'"),
      'name?': type('string'),
    }),
  )
  .output(ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDomains = os
  .route({ method: 'POST', path: '/domains', tags: ['Domains'], summary: 'Create a domain' })
  .input(ApiCoreDtoDomainsDomainSchema)
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsCount = os
  .route({
    method: 'GET',
    path: '/domains/count',
    tags: ['Domains'],
    summary: 'Retrieve count of domains',
  })
  .input(
    type({ 'type?': type("'system' | 'go' | 'personal' | 'dedicated'"), 'name?': type('string') }),
  )
  .output(ApiCoreResponsesCountResponceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsId = os
  .route({ method: 'GET', path: '/domains/{id}', tags: ['Domains'], summary: 'Get a domain' })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(ApiCoreDtoDomainsDomainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDomainsId = os
  .route({ method: 'POST', path: '/domains/{id}', tags: ['Domains'], summary: 'Update a domain' })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'custom404?': type('string'),
      'customHomepage?': type('string'),
      'name?': type('string'),
      'type?': type("'System' | 'Go' | 'Dedicated' | 'Personal'"),
    }),
  )
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDomainsId = os
  .route({ method: 'DELETE', path: '/domains/{id}', tags: ['Domains'], summary: 'Delete a domain' })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
