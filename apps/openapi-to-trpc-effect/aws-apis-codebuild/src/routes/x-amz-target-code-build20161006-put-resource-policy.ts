import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutResourcePolicyInputSchema, PutResourcePolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006PutResourcePolicyRouter = t.router({
  postXAmzTargetCodeBuild20161006PutResourcePolicy: t.procedure
    .input(Schema.toStandardSchemaV1(PutResourcePolicyInputSchema))
    .output(Schema.toStandardSchemaV1(PutResourcePolicyOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
