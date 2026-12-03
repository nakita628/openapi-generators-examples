import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateServiceInstanceInputSchema, UpdateServiceInstanceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720UpdateServiceInstanceRouter = t.router({
  postXAmzTargetAwsProton20200720UpdateServiceInstance: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateServiceInstanceInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateServiceInstanceOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
