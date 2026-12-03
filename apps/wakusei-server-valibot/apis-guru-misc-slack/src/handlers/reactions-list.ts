import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsPagingSchema, ObjsResponseMetadataSchema } from '../components'

export const getReactionsList = os
  .route({
    method: 'GET',
    path: '/reactions.list',
    tags: ['reactions'],
    description: 'Lists reactions made by a user.',
    successDescription: 'Typical success response',
  })
  .input(
    v.object({
      token: v.string(),
      user: v.optional(v.string()),
      full: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
        response_metadata: v.optional(ObjsResponseMetadataSchema),
      }),
      v.description('Schema for successful response from reactions.list method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
