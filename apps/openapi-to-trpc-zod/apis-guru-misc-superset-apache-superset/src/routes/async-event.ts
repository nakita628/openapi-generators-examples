import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const asyncEventRouter = t.router({
  getAsyncEvent: t.procedure
    .input(z.object({ last_id: z.string().exactOptional() }))
    .output(
      z.object({
        result: z
          .array(
            z.object({
              channel_id: z.string().exactOptional(),
              errors: z.array(z.object({})).exactOptional(),
              id: z.string().exactOptional(),
              job_id: z.string().exactOptional(),
              result_url: z.string().exactOptional(),
              status: z.string().exactOptional(),
              user_id: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
