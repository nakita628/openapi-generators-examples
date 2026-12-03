import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateServiceInputSchema, UpdateServiceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720UpdateServiceRouter = t.router({
  postXAmzTargetAwsProton20200720UpdateService: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateServiceInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateServiceOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
