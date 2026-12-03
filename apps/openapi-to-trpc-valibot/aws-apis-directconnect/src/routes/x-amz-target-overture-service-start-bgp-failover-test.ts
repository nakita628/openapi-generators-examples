import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartBgpFailoverTestRequestSchema,
  StartBgpFailoverTestResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceStartBgpFailoverTestRouter = t.router({
  postXAmzTargetOvertureServiceStartBgpFailoverTest: t.procedure
    .input(StartBgpFailoverTestRequestSchema)
    .output(StartBgpFailoverTestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
