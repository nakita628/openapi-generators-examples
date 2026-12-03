import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BulkUpdateNegativeKeywordRequestSchema,
  BulkUpdateNegativeKeywordResponseSchema,
} from '../components'

const t = initTRPC.create()

export const bulkUpdateNegativeKeywordRouter = t.router({
  postBulkUpdateNegativeKeyword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        BulkUpdateNegativeKeywordRequestSchema.annotate({
          description:
            'A type that defines the fields for the bulk request to update negative keyword statuses.',
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BulkUpdateNegativeKeywordResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
