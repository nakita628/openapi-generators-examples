import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          catalog_id: PinterestLibIntegerFormatTypeSchema.annotate({
            description: 'Catalog id pertaining to the retail item',
            jsonSchemaExamples: ['2680059592705'],
          }),
          items: Schema.Array(AdvancedAuctionKeySchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(10000))
            .annotate({ description: 'A list of retail catalog items to fetch bid options for' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdvancedAuctionItemsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdvancedAuctionItemsSubmit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          catalog_id: PinterestLibIntegerFormatTypeSchema.annotate({
            description: 'Catalog id pertaining to all items',
            jsonSchemaExamples: ['2680059592705'],
          }),
          items: Schema.Array(AdvancedAuctionItemsSubmitRecordSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(10000))
            .annotate({ description: 'Array of item bid option operations' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdvancedAuctionProcessedItemsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
