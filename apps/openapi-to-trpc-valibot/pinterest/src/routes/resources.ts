import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .output(v.object({ items: v.array(AdAccountsCountrySchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesDeliveryMetrics: t.procedure
    .input(v.partial(v.object({ report_type: ReportTypeSchema })))
    .output(v.object({ items: v.array(DeliveryMetricsResponseItemsItemsSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesLeadFormQuestions: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getResourcesMetricsReadyState: t.procedure
    .input(v.object({ date: v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)) }))
    .output(BookClosedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesTargetingInterestsInterestId: t.procedure
    .input(v.object({ interest_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }))
    .output(SingleInterestTargetingOptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesTargetingTargetingType: t.procedure
    .input(
      v.object({
        targeting_type: PublicTargetingTypeSchema,
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        client_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        oauth_signature: v.optional(v.string()),
        timestamp: v.optional(v.pipe(v.string(), v.regex(/\d+/))),
      }),
    )
    .output(v.array(TargetingOptionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
