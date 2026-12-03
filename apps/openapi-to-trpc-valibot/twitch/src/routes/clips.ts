import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateClipResponseSchema,
  GetClipsDownloadResponseSchema,
  GetClipsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const clipsRouter = t.router({
  getClips: t.procedure
    .input(
      v.partial(
        v.object({
          broadcaster_id: v.string(),
          game_id: v.string(),
          id: v.array(v.string()),
          started_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          ended_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          first: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          before: v.string(),
          after: v.string(),
          is_featured: v.boolean(),
        }),
      ),
    )
    .output(GetClipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClips: t.procedure
    .input(
      v.object({
        broadcaster_id: v.string(),
        title: v.optional(v.string()),
        duration: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
      }),
    )
    .output(CreateClipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClipsDownloads: t.procedure
    .input(
      v.object({ editor_id: v.string(), broadcaster_id: v.string(), clip_id: v.array(v.string()) }),
    )
    .output(GetClipsDownloadResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
