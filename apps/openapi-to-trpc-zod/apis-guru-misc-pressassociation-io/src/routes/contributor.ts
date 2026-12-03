import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const contributorRouter = t.router({
  getContributor: t.procedure
    .input(
      z.object({
        updatedAfter: z
          .string()
          .regex(/date-time/)
          .default('2015-05-05T00:00:00.000Z')
          .exactOptional(),
        limit: z.int32().default(100).exactOptional(),
        aliases: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContributorContributorId: t.procedure
    .input(
      z.object({ contributorId: z.string(), aliases: z.boolean().default(true).exactOptional() }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
