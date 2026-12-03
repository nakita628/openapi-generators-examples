import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const dataRouter = t.router({
  getDataV1Availability: t.procedure
    .input(z.object({ entity_id: z.string(), app_token: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataV1ConstraintVariable: t.procedure
    .input(
      z.object({
        variable: z.string(),
        entity_id: z.string(),
        constraint: z.string(),
        app_token: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataV1MapNew: t.procedure
    .input(
      z.object({
        variable: z.string(),
        entity_id: z.string(),
        constraint: z.string().exactOptional(),
        app_token: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataV1Values: t.procedure
    .input(
      z.object({
        variable: z.string(),
        entity_id: z.string().exactOptional(),
        forecast: z.number().exactOptional(),
        describe: z.boolean().exactOptional(),
        format: z.literal('google').exactOptional(),
        app_token: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
