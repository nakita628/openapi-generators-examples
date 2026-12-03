import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GoogleAdsHomeservicesLocalservicesV1SearchAccountReportsResponseSchema,
  GoogleAdsHomeservicesLocalservicesV1SearchDetailedLeadReportsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1AccountReportsSearch: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        'endDate.day': z.int().exactOptional(),
        'endDate.month': z.int().exactOptional(),
        'endDate.year': z.int().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
        'startDate.day': z.int().exactOptional(),
        'startDate.month': z.int().exactOptional(),
        'startDate.year': z.int().exactOptional(),
      }),
    )
    .output(GoogleAdsHomeservicesLocalservicesV1SearchAccountReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DetailedLeadReportsSearch: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        'endDate.day': z.int().exactOptional(),
        'endDate.month': z.int().exactOptional(),
        'endDate.year': z.int().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
        'startDate.day': z.int().exactOptional(),
        'startDate.month': z.int().exactOptional(),
        'startDate.year': z.int().exactOptional(),
      }),
    )
    .output(GoogleAdsHomeservicesLocalservicesV1SearchDetailedLeadReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
