import { os } from '@orpc/server'
import * as v from 'valibot'
import { JsonSuccessBaseSchema } from '../components'

export const getThumbnailStatusRealmIdStrFilename = os
  .route({
    method: 'GET',
    path: '/thumbnail/status/{realm_id_str}/{filename}',
    tags: ['messages'],
    summary: 'Check thumbnail status',
    description:
      'Check whether a thumbnail exists for a specific file uploaded by a user.\nThis endpoint is intended to be polled by clients to determine when\nthumbnail generation is complete.\n\n**Changes**: New in Zulip 12.0 (feature level 479).\n',
    successDescription: 'Success.',
  })
  .input(
    v.object({
      realm_id_str: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      filename: v.string(),
    }),
  )
  .output(
    v.intersect([
      JsonSuccessBaseSchema,
      v.pipe(
        v.strictObject({
          result: v.optional(v.any()),
          msg: v.optional(v.any()),
          ignored_parameters_unsupported: v.optional(v.any()),
          has_thumbnail: v.pipe(
            v.boolean(),
            v.description('A boolean indicating whether the thumbnail exists.\n'),
          ),
        }),
        v.metadata({ examples: [{ msg: '', result: 'success', has_thumbnail: true }] }),
      ),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
