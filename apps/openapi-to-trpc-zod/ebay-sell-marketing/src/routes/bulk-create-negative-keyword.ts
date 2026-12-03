import { initTRPC, TRPCError } from '@trpc/server'
import {
  BulkCreateNegativeKeywordRequestSchema,
  BulkCreateNegativeKeywordResponseSchema,
} from '../components'

const t = initTRPC.create()

export const bulkCreateNegativeKeywordRouter = t.router({
  postBulkCreateNegativeKeyword: t.procedure
    .input(
      BulkCreateNegativeKeywordRequestSchema.meta({
        description:
          'A type that defines the fields for the bulk request to create negative keywords.',
      }),
    )
    .output(BulkCreateNegativeKeywordResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
