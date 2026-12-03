import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StorySchema } from '../components'

const t = initTRPC.create()

export const fileRouter = t.router({
  postFile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ include_outline: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_outline: Schema.optionalKey(Schema.Boolean),
          content_length: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          file: Schema.optionalKey(Schema.String),
          file_name: Schema.optionalKey(Schema.String),
          mimetype: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
