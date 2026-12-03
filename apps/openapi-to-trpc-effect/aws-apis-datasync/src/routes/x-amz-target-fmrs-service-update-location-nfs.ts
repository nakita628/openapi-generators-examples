import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateLocationNfsRequestSchema, UpdateLocationNfsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceUpdateLocationNfsRouter = t.router({
  postXAmzTargetFmrsServiceUpdateLocationNfs: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateLocationNfsRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateLocationNfsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
