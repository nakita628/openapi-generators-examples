import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteServiceInputSchema, DeleteServiceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720DeleteServiceRouter = t.router({
  postXAmzTargetAwsProton20200720DeleteService: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteServiceInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteServiceOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
