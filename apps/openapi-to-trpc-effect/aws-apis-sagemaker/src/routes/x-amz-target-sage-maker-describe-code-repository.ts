import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeCodeRepositoryInputSchema,
  DescribeCodeRepositoryOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeCodeRepositoryRouter = t.router({
  postXAmzTargetSageMakerDescribeCodeRepository: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeCodeRepositoryInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeCodeRepositoryOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
