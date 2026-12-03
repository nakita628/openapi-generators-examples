import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteRepositoryInputSchema, DeleteRepositoryOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720DeleteRepositoryRouter = t.router({
  postXAmzTargetAwsProton20200720DeleteRepository: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteRepositoryInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteRepositoryOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
