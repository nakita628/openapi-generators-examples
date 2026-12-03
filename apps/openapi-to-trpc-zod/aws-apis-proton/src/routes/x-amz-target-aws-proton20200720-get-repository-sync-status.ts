import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetRepositorySyncStatusInputSchema,
  GetRepositorySyncStatusOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720GetRepositorySyncStatusRouter = t.router({
  postXAmzTargetAwsProton20200720GetRepositorySyncStatus: t.procedure
    .input(GetRepositorySyncStatusInputSchema)
    .output(GetRepositorySyncStatusOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
