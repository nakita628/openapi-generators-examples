import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteRepositoryRequestSchema, DeleteRepositoryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRepositoryRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRepository: t.procedure
    .input(DeleteRepositoryRequestSchema)
    .output(DeleteRepositoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
