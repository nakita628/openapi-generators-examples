import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteTemplateSyncConfigInputSchema,
  DeleteTemplateSyncConfigOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720DeleteTemplateSyncConfigRouter = t.router({
  postXAmzTargetAwsProton20200720DeleteTemplateSyncConfig: t.procedure
    .input(DeleteTemplateSyncConfigInputSchema)
    .output(DeleteTemplateSyncConfigOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
