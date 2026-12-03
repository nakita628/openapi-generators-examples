import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GaDataSchema, McfDataSchema, RealtimeDataSchema } from '../components'

const t = initTRPC.create()

export const dataRouter = t.router({
  getDataGa: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        ids: v.string(),
        'start-date': v.string(),
        'end-date': v.string(),
        metrics: v.string(),
        dimensions: v.optional(v.string()),
        filters: v.optional(v.string()),
        'include-empty-rows': v.optional(v.boolean()),
        'max-results': v.optional(v.pipe(v.number(), v.integer())),
        output: v.optional(v.picklist(['dataTable', 'json'])),
        samplingLevel: v.optional(v.picklist(['DEFAULT', 'FASTER', 'HIGHER_PRECISION'])),
        segment: v.optional(v.string()),
        sort: v.optional(v.string()),
        'start-index': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
      }),
    )
    .output(GaDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataMcf: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        ids: v.string(),
        'start-date': v.string(),
        'end-date': v.string(),
        metrics: v.string(),
        dimensions: v.optional(v.string()),
        filters: v.optional(v.string()),
        'max-results': v.optional(v.pipe(v.number(), v.integer())),
        samplingLevel: v.optional(v.picklist(['DEFAULT', 'FASTER', 'HIGHER_PRECISION'])),
        sort: v.optional(v.string()),
        'start-index': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
      }),
    )
    .output(McfDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataRealtime: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        ids: v.string(),
        metrics: v.string(),
        dimensions: v.optional(v.string()),
        filters: v.optional(v.string()),
        'max-results': v.optional(v.pipe(v.number(), v.integer())),
        sort: v.optional(v.string()),
      }),
    )
    .output(RealtimeDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
