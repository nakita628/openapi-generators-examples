import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ResumeGameServerGroupInputSchema, ResumeGameServerGroupOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftResumeGameServerGroupRouter = t.router({
  postXAmzTargetGameLiftResumeGameServerGroup: t.procedure
    .input(Schema.toStandardSchemaV1(ResumeGameServerGroupInputSchema))
    .output(Schema.toStandardSchemaV1(ResumeGameServerGroupOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
