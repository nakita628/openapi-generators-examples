import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SourceServerIDSchema, StartTestResponseSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const StartTestRouter = t.router({
  postStartTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceServerIDs: Schema.Array(SourceServerIDSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(200))
            .annotate({ description: 'Start Test for Source Server IDs.' }),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, TagValueSchema).annotate({
              description: 'Start Test by Tags.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StartTestResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
