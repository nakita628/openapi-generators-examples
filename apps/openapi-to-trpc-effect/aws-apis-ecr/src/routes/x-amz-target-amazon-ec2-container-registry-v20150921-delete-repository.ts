import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteRepositoryRequestSchema, DeleteRepositoryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRepositoryRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRepository: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteRepositoryRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteRepositoryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
