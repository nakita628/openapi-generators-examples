import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetServiceInstanceSyncStatusInputSchema,
  GetServiceInstanceSyncStatusOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720GetServiceInstanceSyncStatusRouter = t.router({
  postXAmzTargetAwsProton20200720GetServiceInstanceSyncStatus: t.procedure
    .input(GetServiceInstanceSyncStatusInputSchema)
    .output(GetServiceInstanceSyncStatusOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
