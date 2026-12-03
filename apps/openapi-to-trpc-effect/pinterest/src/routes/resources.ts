import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AdAccountsCountrySchema,
  BookClosedSchema,
  DeliveryMetricsResponseItemsItemsSchema,
  PublicTargetingTypeSchema,
  ReportTypeSchema,
  SingleInterestTargetingOptionSchema,
  TargetingOptionSchema,
} from '../components'

const t = initTRPC.create()

export const resourcesRouter = t.router({
  getResourcesAdAccountCountries: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ items: Schema.Array(AdAccountsCountrySchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesDeliveryMetrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ report_type: Schema.optionalKey(ReportTypeSchema) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ items: Schema.Array(DeliveryMetricsResponseItemsItemsSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesLeadFormQuestions: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getResourcesMetricsReadyState: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ date: Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BookClosedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesTargetingInterestsInterestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          interest_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SingleInterestTargetingOptionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesTargetingTargetingType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          targeting_type: PublicTargetingTypeSchema,
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          client_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          oauth_signature: Schema.optionalKey(Schema.String),
          timestamp: Schema.optionalKey(Schema.String.check(Schema.isPattern(/\d+/))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TargetingOptionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
