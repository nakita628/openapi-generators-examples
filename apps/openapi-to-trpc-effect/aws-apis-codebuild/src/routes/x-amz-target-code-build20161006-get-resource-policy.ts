import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetResourcePolicyInputSchema, GetResourcePolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006GetResourcePolicyRouter = t.router({
  postXAmzTargetCodeBuild20161006GetResourcePolicy: t.procedure
    .input(Schema.toStandardSchemaV1(GetResourcePolicyInputSchema))
    .output(Schema.toStandardSchemaV1(GetResourcePolicyOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
