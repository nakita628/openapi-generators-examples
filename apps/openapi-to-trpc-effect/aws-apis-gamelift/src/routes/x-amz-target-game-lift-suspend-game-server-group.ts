import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SuspendGameServerGroupInputSchema,
  SuspendGameServerGroupOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftSuspendGameServerGroupRouter = t.router({
  postXAmzTargetGameLiftSuspendGameServerGroup: t.procedure
    .input(Schema.toStandardSchemaV1(SuspendGameServerGroupInputSchema))
    .output(Schema.toStandardSchemaV1(SuspendGameServerGroupOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
