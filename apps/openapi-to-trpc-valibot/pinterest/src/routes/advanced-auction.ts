import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AdvancedAuctionItemsSchema,
  AdvancedAuctionItemsSubmitRecordSchema,
  AdvancedAuctionKeySchema,
  AdvancedAuctionProcessedItemsSchema,
  PinterestLibIntegerFormatTypeSchema,
} from '../components'

const t = initTRPC.create()

export const advancedAuctionRouter = t.router({
  postAdvancedAuctionItemsGet: t.procedure
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        catalog_id: v.pipe(
          PinterestLibIntegerFormatTypeSchema,
          v.description('Catalog id pertaining to the retail item'),
          v.metadata({ examples: ['2680059592705'] }),
        ),
        items: v.pipe(
          v.pipe(v.array(AdvancedAuctionKeySchema), v.minLength(1), v.maxLength(10000)),
          v.description('A list of retail catalog items to fetch bid options for'),
        ),
      }),
    )
    .output(AdvancedAuctionItemsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdvancedAuctionItemsSubmit: t.procedure
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        catalog_id: v.pipe(
          PinterestLibIntegerFormatTypeSchema,
          v.description('Catalog id pertaining to all items'),
          v.metadata({ examples: ['2680059592705'] }),
        ),
        items: v.pipe(
          v.pipe(
            v.array(AdvancedAuctionItemsSubmitRecordSchema),
            v.minLength(1),
            v.maxLength(10000),
          ),
          v.description('Array of item bid option operations'),
        ),
      }),
    )
    .output(AdvancedAuctionProcessedItemsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
