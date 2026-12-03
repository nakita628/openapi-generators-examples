import { os } from '@orpc/server'
import { type } from 'arktype'
import { MessagingUrlDomainSchema, PaginationMetaSchema } from '../components'

export const getMessagingUrlDomains = os
  .route({
    method: 'GET',
    path: '/messaging_url_domains',
    tags: ['Messaging URL Domains'],
    summary: 'List messaging URL domains',
    successDescription: 'Successful response with details about a messaging URL domain.',
  })
  .input(
    type({
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(type({ 'data?': type(MessagingUrlDomainSchema).array(), 'meta?': PaginationMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
