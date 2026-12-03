import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateNegativeKeywordRequestSchema,
  NegativeKeywordPagedCollectionResponseSchema,
  NegativeKeywordSchema,
} from '../components'

const t = initTRPC.create()

export const negativeKeywordRouter = t.router({
  getNegativeKeyword: t.procedure
    .input(
      z.object({
        ad_group_ids: z.string().exactOptional(),
        campaign_ids: z.string().exactOptional(),
        limit: z.string().exactOptional(),
        negative_keyword_status: z.string().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(NegativeKeywordPagedCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNegativeKeyword: t.procedure
    .input(
      CreateNegativeKeywordRequestSchema.meta({
        description: 'A type that defines the fields for the request to create a negative keyword.',
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNegativeKeywordNegativeKeywordId: t.procedure
    .input(z.object({ negative_keyword_id: z.string() }))
    .output(NegativeKeywordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNegativeKeywordNegativeKeywordId: t.procedure
    .input(
      z.object({
        negative_keyword_id: z.string(),
        negativeKeywordStatus: z
          .string()
          .meta({
            description:
              "A field that defines the status of the negative keyword. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:NegativeKeywordStatusEnum'>eBay API documentation</a>",
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
