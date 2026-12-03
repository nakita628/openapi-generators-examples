import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BulkCreateNegativeKeywordRequestSchema,
  BulkCreateNegativeKeywordResponseSchema,
} from '../components'

const t = initTRPC.create()

export const bulkCreateNegativeKeywordRouter = t.router({
  postBulkCreateNegativeKeyword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        BulkCreateNegativeKeywordRequestSchema.annotate({
          description:
            'A type that defines the fields for the bulk request to create negative keywords.',
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BulkCreateNegativeKeywordResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
