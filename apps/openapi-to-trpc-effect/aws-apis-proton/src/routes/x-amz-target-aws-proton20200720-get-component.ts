import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetComponentInputSchema, GetComponentOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720GetComponentRouter = t.router({
  postXAmzTargetAwsProton20200720GetComponent: t.procedure
    .input(Schema.toStandardSchemaV1(GetComponentInputSchema))
    .output(Schema.toStandardSchemaV1(GetComponentOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
