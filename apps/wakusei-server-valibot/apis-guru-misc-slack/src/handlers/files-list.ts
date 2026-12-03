import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsFileSchema, ObjsPagingSchema } from '../components'

export const getFilesList = os
  .route({
    method: 'GET',
    path: '/files.list',
    tags: ['files'],
    description: 'List for a team, in a channel, or from a user with applied filters.',
    successDescription: 'Typical success response',
  })
  .input(
    v.object({
      token: v.optional(v.string()),
      user: v.optional(v.string()),
      channel: v.optional(v.string()),
      ts_from: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      ts_to: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      types: v.optional(v.string()),
      count: v.optional(v.string()),
      page: v.optional(v.string()),
      show_files_hidden_by_limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.strictObject({
        files: v.pipe(
          v.array(ObjsFileSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
        ok: DefsOkTrueSchema,
        paging: ObjsPagingSchema,
      }),
      v.description('Schema for successful response from files.list method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
