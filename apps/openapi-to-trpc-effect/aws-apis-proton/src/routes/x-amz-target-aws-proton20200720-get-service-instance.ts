import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetServiceInstanceInputSchema, GetServiceInstanceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720GetServiceInstanceRouter = t.router({
  postXAmzTargetAwsProton20200720GetServiceInstance: t.procedure
    .input(Schema.toStandardSchemaV1(GetServiceInstanceInputSchema))
    .output(Schema.toStandardSchemaV1(GetServiceInstanceOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
