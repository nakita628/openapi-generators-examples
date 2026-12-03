import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsPagingSchema } from '../components'

export const getStarsList = os
  .route({
    method: 'GET',
    path: '/stars.list',
    tags: ['stars'],
    description: 'Lists stars for a user.',
    successDescription: 'Typical success response',
  })
  .input(
    v.object({
      token: v.optional(v.string()),
      count: v.optional(v.string()),
      page: v.optional(v.string()),
      cursor: v.optional(v.string()),
      limit: v.optional(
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
  .output(
    v.pipe(
      v.strictObject({
        items: v.array(v.any()),
        ok: DefsOkTrueSchema,
        paging: v.optional(ObjsPagingSchema),
      }),
      v.description('Schema for successful response from stars.list method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
