import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateNegativeKeywordRequestSchema,
  NegativeKeywordPagedCollectionResponseSchema,
  NegativeKeywordSchema,
} from '../components'

const t = initTRPC.create()

export const negativeKeywordRouter = t.router({
  getNegativeKeyword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_group_ids: Schema.optionalKey(Schema.String),
          campaign_ids: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
          negative_keyword_status: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NegativeKeywordPagedCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNegativeKeyword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        CreateNegativeKeywordRequestSchema.annotate({
          description:
            'A type that defines the fields for the request to create a negative keyword.',
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNegativeKeywordNegativeKeywordId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ negative_keyword_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(NegativeKeywordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNegativeKeywordNegativeKeywordId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          negative_keyword_id: Schema.String,
          negativeKeywordStatus: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A field that defines the status of the negative keyword. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:NegativeKeywordStatusEnum'>eBay API documentation</a>",
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
