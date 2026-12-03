import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateEnvironmentInputSchema, CreateEnvironmentOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720CreateEnvironmentRouter = t.router({
  postXAmzTargetAwsProton20200720CreateEnvironment: t.procedure
    .input(Schema.toStandardSchemaV1(CreateEnvironmentInputSchema))
    .output(Schema.toStandardSchemaV1(CreateEnvironmentOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
