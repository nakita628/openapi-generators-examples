import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GoogleAdsHomeservicesLocalservicesV1SearchAccountReportsResponseSchema,
  GoogleAdsHomeservicesLocalservicesV1SearchDetailedLeadReportsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1AccountReportsSearch: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          'endDate.day': v.pipe(v.number(), v.integer()),
          'endDate.month': v.pipe(v.number(), v.integer()),
          'endDate.year': v.pipe(v.number(), v.integer()),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
          query: v.string(),
          'startDate.day': v.pipe(v.number(), v.integer()),
          'startDate.month': v.pipe(v.number(), v.integer()),
          'startDate.year': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(GoogleAdsHomeservicesLocalservicesV1SearchAccountReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DetailedLeadReportsSearch: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          'endDate.day': v.pipe(v.number(), v.integer()),
          'endDate.month': v.pipe(v.number(), v.integer()),
          'endDate.year': v.pipe(v.number(), v.integer()),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
          query: v.string(),
          'startDate.day': v.pipe(v.number(), v.integer()),
          'startDate.month': v.pipe(v.number(), v.integer()),
          'startDate.year': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(GoogleAdsHomeservicesLocalservicesV1SearchDetailedLeadReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
