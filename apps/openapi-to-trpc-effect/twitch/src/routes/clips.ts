import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateClipResponseSchema,
  GetClipsDownloadResponseSchema,
  GetClipsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const clipsRouter = t.router({
  getClips: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.optionalKey(Schema.String),
          game_id: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.Array(Schema.String)),
          started_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          ended_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          before: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          is_featured: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetClipsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClips: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          title: Schema.optionalKey(Schema.String),
          duration: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateClipResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClipsDownloads: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          editor_id: Schema.String,
          broadcaster_id: Schema.String,
          clip_id: Schema.Array(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetClipsDownloadResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
