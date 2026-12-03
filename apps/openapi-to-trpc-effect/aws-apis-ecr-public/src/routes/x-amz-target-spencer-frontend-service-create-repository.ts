import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateRepositoryRequestSchema, CreateRepositoryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSpencerFrontendServiceCreateRepositoryRouter = t.router({
  postXAmzTargetSpencerFrontendServiceCreateRepository: t.procedure
    .input(Schema.toStandardSchemaV1(CreateRepositoryRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateRepositoryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
