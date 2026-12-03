import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BulkCreateNegativeKeywordRequestSchema,
  BulkCreateNegativeKeywordResponseSchema,
} from '../components'

const t = initTRPC.create()

export const bulkCreateNegativeKeywordRouter = t.router({
  postBulkCreateNegativeKeyword: t.procedure
    .input(
      v.pipe(
        BulkCreateNegativeKeywordRequestSchema,
        v.description(
          'A type that defines the fields for the bulk request to create negative keywords.',
        ),
      ),
    )
    .output(BulkCreateNegativeKeywordResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
