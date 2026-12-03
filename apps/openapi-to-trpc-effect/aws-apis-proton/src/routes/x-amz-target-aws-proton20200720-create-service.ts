import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateServiceInputSchema, CreateServiceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720CreateServiceRouter = t.router({
  postXAmzTargetAwsProton20200720CreateService: t.procedure
    .input(Schema.toStandardSchemaV1(CreateServiceInputSchema))
    .output(Schema.toStandardSchemaV1(CreateServiceOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
