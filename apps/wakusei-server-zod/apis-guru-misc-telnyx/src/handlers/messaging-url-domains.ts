import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(MessagingUrlDomainSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
