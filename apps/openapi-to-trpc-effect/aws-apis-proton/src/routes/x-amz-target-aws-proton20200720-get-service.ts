import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetServiceInputSchema, GetServiceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720GetServiceRouter = t.router({
  postXAmzTargetAwsProton20200720GetService: t.procedure
    .input(Schema.toStandardSchemaV1(GetServiceInputSchema))
    .output(Schema.toStandardSchemaV1(GetServiceOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
