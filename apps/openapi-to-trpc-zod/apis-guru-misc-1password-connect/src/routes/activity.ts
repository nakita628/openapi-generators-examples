import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { APIRequestSchema } from '../components'

const t = initTRPC.create()

export const activityRouter = t.router({
  getActivity: t.procedure
    .input(
      z.object({
        limit: z
          .int()
          .default(50)
          .meta({ examples: [10] })
          .exactOptional(),
        offset: z
          .int()
          .default(0)
          .meta({ examples: [50] })
          .exactOptional(),
      }),
    )
    .output(z.array(APIRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
