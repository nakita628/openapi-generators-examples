import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BatchGetRecordIdentifierSchema, BatchGetRecordResponseSchema } from '../components'

const t = initTRPC.create()

export const BatchGetRecordRouter = t.router({
  postBatchGetRecord: t.procedure
    .input(
      z.object({
        Identifiers: z
          .array(BatchGetRecordIdentifierSchema)
          .min(1)
          .max(10)
          .meta({
            description:
              'A list of <code>FeatureGroup</code> names, with their corresponding <code>RecordIdentifier</code> value, and Feature name that have been requested to be retrieved in batch.',
          }),
      }),
    )
    .output(BatchGetRecordResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
