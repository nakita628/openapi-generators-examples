import { os } from '@orpc/server'
import * as v from 'valibot'
import { PayItemSchema, PayItemsSchema } from '../components'

export const getPayItems = os
  .route({
    method: 'GET',
    path: '/PayItems',
    tags: ['PayrollAu'],
    summary: 'Retrieves pay items',
    successDescription: 'search results matching criteria',
  })
  .input(
    v.object({
      where: v.optional(v.string()),
      order: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(PayItemsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPayItems = os
  .route({
    method: 'POST',
    path: '/PayItems',
    tags: ['PayrollAu'],
    summary: 'Creates a pay item',
    successDescription: 'A successful request - currently returns empty array for JSON',
  })
  .input(PayItemSchema)
  .output(PayItemsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
