import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchV1Dataset: t.procedure
    .input(
      z.object({
        entity_id: z.string().exactOptional(),
        dataset_id: z.string().exactOptional(),
        limit: z.number().default(10).exactOptional(),
        offset: z.number().exactOptional(),
        app_token: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchV1Question: t.procedure
    .input(
      z.object({
        query: z.string(),
        limit: z.number().default(10).exactOptional(),
        offset: z.number().exactOptional(),
        app_token: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
