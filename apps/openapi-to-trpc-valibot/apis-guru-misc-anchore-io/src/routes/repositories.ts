import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SubscriptionListSchema } from '../components'

const t = initTRPC.create()

export const repositoriesRouter = t.router({
  postRepositories: t.procedure
    .input(
      v.object({
        repository: v.string(),
        autosubscribe: v.optional(v.boolean()),
        dryrun: v.optional(v.boolean()),
      }),
    )
    .output(SubscriptionListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
