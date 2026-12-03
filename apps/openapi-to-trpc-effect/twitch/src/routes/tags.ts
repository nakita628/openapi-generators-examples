import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetAllStreamTagsResponseSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTagsStreams: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tag_id: Schema.optionalKey(Schema.Array(Schema.String)),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAllStreamTagsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
