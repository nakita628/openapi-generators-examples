import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopBgpFailoverTestRequestSchema, StopBgpFailoverTestResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceStopBgpFailoverTestRouter = t.router({
  postXAmzTargetOvertureServiceStopBgpFailoverTest: t.procedure
    .input(Schema.toStandardSchemaV1(StopBgpFailoverTestRequestSchema))
    .output(Schema.toStandardSchemaV1(StopBgpFailoverTestResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
