import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetApplicationRevisionInputSchema,
  GetApplicationRevisionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006GetApplicationRevisionRouter = t.router({
  postXAmzTargetCodeDeploy20141006GetApplicationRevision: t.procedure
    .input(GetApplicationRevisionInputSchema)
    .output(GetApplicationRevisionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
