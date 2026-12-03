import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BulkUpdateNegativeKeywordRequestSchema,
  BulkUpdateNegativeKeywordResponseSchema,
} from '../components'

const t = initTRPC.create()

export const bulkUpdateNegativeKeywordRouter = t.router({
  postBulkUpdateNegativeKeyword: t.procedure
    .input(
      v.pipe(
        BulkUpdateNegativeKeywordRequestSchema,
        v.description(
          'A type that defines the fields for the bulk request to update negative keyword statuses.',
        ),
      ),
    )
    .output(BulkUpdateNegativeKeywordResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
