import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        catalog_id: PinterestLibIntegerFormatTypeSchema.meta({
          description: 'Catalog id pertaining to the retail item',
          examples: ['2680059592705'],
        }),
        items: z
          .array(AdvancedAuctionKeySchema)
          .min(1)
          .max(10000)
          .meta({ description: 'A list of retail catalog items to fetch bid options for' }),
      }),
    )
    .output(AdvancedAuctionItemsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdvancedAuctionItemsSubmit: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        catalog_id: PinterestLibIntegerFormatTypeSchema.meta({
          description: 'Catalog id pertaining to all items',
          examples: ['2680059592705'],
        }),
        items: z
          .array(AdvancedAuctionItemsSubmitRecordSchema)
          .min(1)
          .max(10000)
          .meta({ description: 'Array of item bid option operations' }),
      }),
    )
    .output(AdvancedAuctionProcessedItemsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
