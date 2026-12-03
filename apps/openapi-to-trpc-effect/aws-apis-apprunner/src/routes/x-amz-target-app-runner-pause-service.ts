import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PauseServiceRequestSchema, PauseServiceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerPauseServiceRouter = t.router({
  postXAmzTargetAppRunnerPauseService: t.procedure
    .input(Schema.toStandardSchemaV1(PauseServiceRequestSchema))
    .output(Schema.toStandardSchemaV1(PauseServiceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
