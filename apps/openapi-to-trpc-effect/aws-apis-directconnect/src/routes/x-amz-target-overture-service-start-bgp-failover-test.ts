import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartBgpFailoverTestRequestSchema,
  StartBgpFailoverTestResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceStartBgpFailoverTestRouter = t.router({
  postXAmzTargetOvertureServiceStartBgpFailoverTest: t.procedure
    .input(Schema.toStandardSchemaV1(StartBgpFailoverTestRequestSchema))
    .output(Schema.toStandardSchemaV1(StartBgpFailoverTestResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
