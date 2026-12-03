import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { JsonSuccessBaseSchema } from '../components'

const t = initTRPC.create()

export const thumbnailRouter = t.router({
  getThumbnailStatusRealmIdStrFilename: t.procedure
    .input(v.object({ realm_id_str: v.pipe(v.number(), v.integer()), filename: v.string() }))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
