import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchGetRecordIdentifierSchema, BatchGetRecordResponseSchema } from '../components'

const t = initTRPC.create()

export const BatchGetRecordRouter = t.router({
  postBatchGetRecord: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Identifiers: Schema.Array(BatchGetRecordIdentifierSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(10))
            .annotate({
              description:
                'A list of <code>FeatureGroup</code> names, with their corresponding <code>RecordIdentifier</code> value, and Feature name that have been requested to be retrieved in batch.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchGetRecordResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
