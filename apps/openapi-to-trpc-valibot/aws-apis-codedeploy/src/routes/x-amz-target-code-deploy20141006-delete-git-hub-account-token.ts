import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteGitHubAccountTokenInputSchema,
  DeleteGitHubAccountTokenOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006DeleteGitHubAccountTokenRouter = t.router({
  postXAmzTargetCodeDeploy20141006DeleteGitHubAccountToken: t.procedure
    .input(DeleteGitHubAccountTokenInputSchema)
    .output(DeleteGitHubAccountTokenOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
