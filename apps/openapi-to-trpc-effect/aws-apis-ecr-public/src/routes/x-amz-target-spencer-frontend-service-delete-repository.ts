import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteRepositoryRequestSchema, DeleteRepositoryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSpencerFrontendServiceDeleteRepositoryRouter = t.router({
  postXAmzTargetSpencerFrontendServiceDeleteRepository: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteRepositoryRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteRepositoryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
