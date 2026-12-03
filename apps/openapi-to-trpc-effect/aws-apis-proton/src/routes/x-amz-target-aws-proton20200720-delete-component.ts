import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteComponentInputSchema, DeleteComponentOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720DeleteComponentRouter = t.router({
  postXAmzTargetAwsProton20200720DeleteComponent: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteComponentInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteComponentOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
