import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateComponentInputSchema, UpdateComponentOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720UpdateComponentRouter = t.router({
  postXAmzTargetAwsProton20200720UpdateComponent: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateComponentInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateComponentOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
