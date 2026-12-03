import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RepositorySchema } from '../components'

const t = initTRPC.create()

export const repositoriesRouter = t.router({
  getRepositoriesId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(RepositorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
