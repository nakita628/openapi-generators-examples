import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteServiceSyncConfigInputSchema,
  DeleteServiceSyncConfigOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720DeleteServiceSyncConfigRouter = t.router({
  postXAmzTargetAwsProton20200720DeleteServiceSyncConfig: t.procedure
    .input(DeleteServiceSyncConfigInputSchema)
    .output(DeleteServiceSyncConfigOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
