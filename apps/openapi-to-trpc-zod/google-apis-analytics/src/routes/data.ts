import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GaDataSchema, McfDataSchema, RealtimeDataSchema } from '../components'

const t = initTRPC.create()

export const dataRouter = t.router({
  getDataGa: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        ids: z.string(),
        'start-date': z.string(),
        'end-date': z.string(),
        metrics: z.string(),
        dimensions: z.string().exactOptional(),
        filters: z.string().exactOptional(),
        'include-empty-rows': z.boolean().exactOptional(),
        'max-results': z.int().exactOptional(),
        output: z.enum(['dataTable', 'json']).exactOptional(),
        samplingLevel: z.enum(['DEFAULT', 'FASTER', 'HIGHER_PRECISION']).exactOptional(),
        segment: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        'start-index': z.int().min(1).exactOptional(),
      }),
    )
    .output(GaDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataMcf: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        ids: z.string(),
        'start-date': z.string(),
        'end-date': z.string(),
        metrics: z.string(),
        dimensions: z.string().exactOptional(),
        filters: z.string().exactOptional(),
        'max-results': z.int().exactOptional(),
        samplingLevel: z.enum(['DEFAULT', 'FASTER', 'HIGHER_PRECISION']).exactOptional(),
        sort: z.string().exactOptional(),
        'start-index': z.int().min(1).exactOptional(),
      }),
    )
    .output(McfDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataRealtime: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        ids: z.string(),
        metrics: z.string(),
        dimensions: z.string().exactOptional(),
        filters: z.string().exactOptional(),
        'max-results': z.int().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(RealtimeDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
