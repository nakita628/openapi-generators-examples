import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LivesSchema } from '../components'

const t = initTRPC.create()

export const livesRouter = t.router({
  getLives: t.procedure
    .input(
      z.object({
        page: z
          .xor([
            z.int().min(1).default(1),
            z.strictObject({
              number: z.int().min(1).default(1).exactOptional(),
              size: z.int().min(1).max(100).default(50).exactOptional(),
            }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).max(100).default(50).exactOptional(),
      }),
    )
    .output(LivesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
