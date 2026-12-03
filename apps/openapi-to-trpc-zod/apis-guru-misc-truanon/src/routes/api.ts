import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiGetProfile: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .meta({ examples: ['{{your-member-id}}'] })
          .exactOptional(),
        service: z
          .string()
          .meta({ examples: ['{{service-identifier}}'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRequestToken: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .meta({ examples: ['{{your-member-id}}'] })
          .exactOptional(),
        service: z
          .string()
          .meta({ examples: ['{{service-identifier}}'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
