import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const appsRouter = t.router({
  getAppsHubList: t.procedure
    .output(
      v.partial(
        v.object({
          apps: v.array(
            v.object({
              id: v.number(),
              app_id: v.number(),
              summary: v.string(),
              apps: v.array(v.string()),
              approved: v.boolean(),
              votes: v.number(),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsHubGetId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.object({ app: v.object({ summary: v.string(), value: v.any() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsHubGetRawId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.object({ app: v.object({ summary: v.string(), value: v.any() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
