import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateEnvironmentInputSchema, UpdateEnvironmentOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720UpdateEnvironmentRouter = t.router({
  postXAmzTargetAwsProton20200720UpdateEnvironment: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateEnvironmentInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateEnvironmentOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
