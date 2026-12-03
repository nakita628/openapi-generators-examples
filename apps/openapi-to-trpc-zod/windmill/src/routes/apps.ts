import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const appsRouter = t.router({
  getAppsHubList: t.procedure
    .output(
      z.object({
        apps: z
          .array(
            z.object({
              id: z.number(),
              app_id: z.number(),
              summary: z.string(),
              apps: z.array(z.string()),
              approved: z.boolean(),
              votes: z.number(),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsHubGetId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.object({ app: z.object({ summary: z.string(), value: z.any() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsHubGetRawId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.object({ app: z.object({ summary: z.string(), value: z.any() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
