import { initTRPC, TRPCError } from '@trpc/server'
import { GetTemplateSyncStatusInputSchema, GetTemplateSyncStatusOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720GetTemplateSyncStatusRouter = t.router({
  postXAmzTargetAwsProton20200720GetTemplateSyncStatus: t.procedure
    .input(GetTemplateSyncStatusInputSchema)
    .output(GetTemplateSyncStatusOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
