import { initTRPC, TRPCError } from '@trpc/server'
import { CreateRepositoryRequestSchema, CreateRepositoryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSpencerFrontendServiceCreateRepositoryRouter = t.router({
  postXAmzTargetSpencerFrontendServiceCreateRepository: t.procedure
    .input(CreateRepositoryRequestSchema)
    .output(CreateRepositoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
