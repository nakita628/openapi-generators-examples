import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateComponentInputSchema, CreateComponentOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720CreateComponentRouter = t.router({
  postXAmzTargetAwsProton20200720CreateComponent: t.procedure
    .input(Schema.toStandardSchemaV1(CreateComponentInputSchema))
    .output(Schema.toStandardSchemaV1(CreateComponentOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
