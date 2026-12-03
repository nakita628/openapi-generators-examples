import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateServiceInstanceInputSchema, CreateServiceInstanceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720CreateServiceInstanceRouter = t.router({
  postXAmzTargetAwsProton20200720CreateServiceInstance: t.procedure
    .input(Schema.toStandardSchemaV1(CreateServiceInstanceInputSchema))
    .output(Schema.toStandardSchemaV1(CreateServiceInstanceOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
