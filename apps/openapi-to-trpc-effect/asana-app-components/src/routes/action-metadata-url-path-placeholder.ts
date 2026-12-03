import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FormMetadataResponseSchema } from '../components'

const t = initTRPC.create()

export const actionMetadataUrlPathPlaceholderRouter = t.router({
  getActionMetadataUrlPathPlaceholder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(Schema.String),
          action_type: Schema.String,
          project: Schema.String,
          workspace: Schema.String,
          user: Schema.String,
          expires_at: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FormMetadataResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
