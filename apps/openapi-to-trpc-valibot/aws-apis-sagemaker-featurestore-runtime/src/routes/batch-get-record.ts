import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BatchGetRecordIdentifierSchema, BatchGetRecordResponseSchema } from '../components'

const t = initTRPC.create()

export const BatchGetRecordRouter = t.router({
  postBatchGetRecord: t.procedure
    .input(
      v.object({
        Identifiers: v.pipe(
          v.pipe(v.array(BatchGetRecordIdentifierSchema), v.minLength(1), v.maxLength(10)),
          v.description(
            'A list of <code>FeatureGroup</code> names, with their corresponding <code>RecordIdentifier</code> value, and Feature name that have been requested to be retrieved in batch.',
          ),
        ),
      }),
    )
    .output(BatchGetRecordResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
