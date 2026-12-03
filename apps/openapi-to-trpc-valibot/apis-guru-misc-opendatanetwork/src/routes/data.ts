import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const dataRouter = t.router({
  getDataV1Availability: t.procedure
    .input(v.object({ entity_id: v.string(), app_token: v.optional(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataV1ConstraintVariable: t.procedure
    .input(
      v.object({
        variable: v.string(),
        entity_id: v.string(),
        constraint: v.string(),
        app_token: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataV1MapNew: t.procedure
    .input(
      v.object({
        variable: v.string(),
        entity_id: v.string(),
        constraint: v.optional(v.string()),
        app_token: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataV1Values: t.procedure
    .input(
      v.object({
        variable: v.string(),
        entity_id: v.optional(v.string()),
        forecast: v.optional(v.number()),
        describe: v.optional(v.boolean()),
        format: v.optional(v.literal('google')),
        app_token: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
