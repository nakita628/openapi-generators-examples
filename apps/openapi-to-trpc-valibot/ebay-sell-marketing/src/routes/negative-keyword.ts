import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateNegativeKeywordRequestSchema,
  NegativeKeywordPagedCollectionResponseSchema,
  NegativeKeywordSchema,
} from '../components'

const t = initTRPC.create()

export const negativeKeywordRouter = t.router({
  getNegativeKeyword: t.procedure
    .input(
      v.partial(
        v.object({
          ad_group_ids: v.string(),
          campaign_ids: v.string(),
          limit: v.string(),
          negative_keyword_status: v.string(),
          offset: v.string(),
        }),
      ),
    )
    .output(NegativeKeywordPagedCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNegativeKeyword: t.procedure
    .input(
      v.pipe(
        CreateNegativeKeywordRequestSchema,
        v.description(
          'A type that defines the fields for the request to create a negative keyword.',
        ),
      ),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNegativeKeywordNegativeKeywordId: t.procedure
    .input(v.object({ negative_keyword_id: v.string() }))
    .output(NegativeKeywordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNegativeKeywordNegativeKeywordId: t.procedure
    .input(
      v.object({
        negative_keyword_id: v.string(),
        negativeKeywordStatus: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A field that defines the status of the negative keyword. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:NegativeKeywordStatusEnum'>eBay API documentation</a>",
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
