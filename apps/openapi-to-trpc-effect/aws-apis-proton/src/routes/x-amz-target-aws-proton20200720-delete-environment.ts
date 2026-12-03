import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteEnvironmentInputSchema, DeleteEnvironmentOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720DeleteEnvironmentRouter = t.router({
  postXAmzTargetAwsProton20200720DeleteEnvironment: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteEnvironmentInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteEnvironmentOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
