import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteRepositoryRequestSchema, DeleteRepositoryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSpencerFrontendServiceDeleteRepositoryRouter = t.router({
  postXAmzTargetSpencerFrontendServiceDeleteRepository: t.procedure
    .input(DeleteRepositoryRequestSchema)
    .output(DeleteRepositoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
