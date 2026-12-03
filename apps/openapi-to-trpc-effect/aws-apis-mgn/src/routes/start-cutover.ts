import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SourceServerIDSchema, StartCutoverResponseSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const StartCutoverRouter = t.router({
  postStartCutover: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceServerIDs: Schema.Array(SourceServerIDSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(200))
            .annotate({ description: 'Start Cutover by Source Server IDs.' }),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, TagValueSchema).annotate({
              description: 'Start Cutover by Tags.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StartCutoverResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
