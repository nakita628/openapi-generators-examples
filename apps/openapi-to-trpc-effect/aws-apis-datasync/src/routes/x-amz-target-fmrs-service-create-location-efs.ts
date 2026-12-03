import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateLocationEfsRequestSchema, CreateLocationEfsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceCreateLocationEfsRouter = t.router({
  postXAmzTargetFmrsServiceCreateLocationEfs: t.procedure
    .input(Schema.toStandardSchemaV1(CreateLocationEfsRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateLocationEfsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
