import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PaginatedPullrequestsSchema } from '../components'

const t = initTRPC.create()

export const pullrequestsRouter = t.router({
  getPullrequestsSelectedUser: t.procedure
    .input(
      v.object({
        selected_user: v.string(),
        state: v.optional(v.picklist(['OPEN', 'MERGED', 'DECLINED', 'SUPERSEDED'])),
      }),
    )
    .output(PaginatedPullrequestsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
