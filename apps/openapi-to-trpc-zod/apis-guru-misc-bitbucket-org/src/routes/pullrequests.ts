import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PaginatedPullrequestsSchema } from '../components'

const t = initTRPC.create()

export const pullrequestsRouter = t.router({
  getPullrequestsSelectedUser: t.procedure
    .input(
      z.object({
        selected_user: z.string(),
        state: z.enum(['OPEN', 'MERGED', 'DECLINED', 'SUPERSEDED']).exactOptional(),
      }),
    )
    .output(PaginatedPullrequestsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
