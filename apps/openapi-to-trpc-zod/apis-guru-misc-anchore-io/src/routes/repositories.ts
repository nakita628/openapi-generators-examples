import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SubscriptionListSchema } from '../components'

const t = initTRPC.create()

export const repositoriesRouter = t.router({
  postRepositories: t.procedure
    .input(
      z.object({
        repository: z.string(),
        autosubscribe: z.boolean().exactOptional(),
        dryrun: z.boolean().exactOptional(),
      }),
    )
    .output(SubscriptionListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
