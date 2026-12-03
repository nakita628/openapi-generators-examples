import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  NiResponseAsyncSchema,
  NiResponseJsonAdvancedRoamingUnknownSchema,
  NiResponseJsonAdvancedSyncSchema,
} from '../components'

const t = initTRPC.create()

export const advancedRouter = t.router({
  getAdvancedAsyncFormat: t.procedure
    .input(
      v.object({
        format: v.picklist(['json', 'xml']),
        callback: v.string(),
        number: v.pipe(v.string(), v.regex(/^[0-9-+\(\)\s]*$/)),
        country: v.optional(v.pipe(v.string(), v.regex(/[A-Z]{2}/))),
        cnam: v.optional(v.boolean(), false),
        ip: v.optional(v.string()),
      }),
    )
    .output(v.union([NiResponseAsyncSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdvancedFormat: t.procedure
    .input(
      v.object({
        format: v.picklist(['json', 'xml']),
        real_time_data: v.optional(v.boolean()),
        number: v.pipe(v.string(), v.regex(/^[0-9-+\(\)\s]*$/)),
        country: v.optional(v.pipe(v.string(), v.regex(/[A-Z]{2}/))),
        cnam: v.optional(v.boolean(), false),
        ip: v.optional(v.string()),
      }),
    )
    .output(v.union([NiResponseJsonAdvancedSyncSchema, NiResponseJsonAdvancedRoamingUnknownSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
