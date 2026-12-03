import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListRepositoriesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListRepositoriesRouter = t.router({
  postXAmzTargetAwsProton20200720ListRepositories: t.procedure
    .input(v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })))
    .output(ListRepositoriesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
