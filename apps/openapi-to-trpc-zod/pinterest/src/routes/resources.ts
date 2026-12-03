import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .output(z.object({ items: z.array(AdAccountsCountrySchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesDeliveryMetrics: t.procedure
    .input(z.object({ report_type: ReportTypeSchema.exactOptional() }))
    .output(z.object({ items: z.array(DeliveryMetricsResponseItemsItemsSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesLeadFormQuestions: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getResourcesMetricsReadyState: t.procedure
    .input(z.object({ date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/) }))
    .output(BookClosedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesTargetingInterestsInterestId: t.procedure
    .input(z.object({ interest_id: z.string().regex(/^\d+$/).max(18) }))
    .output(SingleInterestTargetingOptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesTargetingTargetingType: t.procedure
    .input(
      z.object({
        targeting_type: PublicTargetingTypeSchema,
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        client_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        oauth_signature: z.string().exactOptional(),
        timestamp: z.string().regex(/\d+/).exactOptional(),
      }),
    )
    .output(z.array(TargetingOptionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
