import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetEnvironmentInputSchema, GetEnvironmentOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720GetEnvironmentRouter = t.router({
  postXAmzTargetAwsProton20200720GetEnvironment: t.procedure
    .input(Schema.toStandardSchemaV1(GetEnvironmentInputSchema))
    .output(Schema.toStandardSchemaV1(GetEnvironmentOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
