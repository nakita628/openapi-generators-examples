import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListRepositoriesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListRepositoriesRouter = t.router({
  postXAmzTargetAwsProton20200720ListRepositories: t.procedure
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(ListRepositoriesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
