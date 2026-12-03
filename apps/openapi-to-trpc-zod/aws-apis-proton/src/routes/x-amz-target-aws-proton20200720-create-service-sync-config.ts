import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateServiceSyncConfigInputSchema,
  CreateServiceSyncConfigOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720CreateServiceSyncConfigRouter = t.router({
  postXAmzTargetAwsProton20200720CreateServiceSyncConfig: t.procedure
    .input(CreateServiceSyncConfigInputSchema)
    .output(CreateServiceSyncConfigOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
