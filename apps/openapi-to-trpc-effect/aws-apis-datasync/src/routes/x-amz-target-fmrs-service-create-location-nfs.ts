import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateLocationNfsRequestSchema, CreateLocationNfsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceCreateLocationNfsRouter = t.router({
  postXAmzTargetFmrsServiceCreateLocationNfs: t.procedure
    .input(Schema.toStandardSchemaV1(CreateLocationNfsRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateLocationNfsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
