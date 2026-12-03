import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FormMetadataResponseSchema } from '../components'

const t = initTRPC.create()

export const formMetadataUrlPathPlaceholderRouter = t.router({
  getFormMetadataUrlPathPlaceholder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          task: Schema.String,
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
