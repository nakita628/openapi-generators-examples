import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealth: t.procedure
    .output(
      z.object({
        version: z
          .string()
          .meta({ examples: ['v2.40.1'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['GoTrue'] })
          .exactOptional(),
        description: z
          .string()
          .meta({ examples: ['GoTrue is a user registration and authentication API'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
