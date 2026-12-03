import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateLocationSmbRequestSchema, UpdateLocationSmbResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceUpdateLocationSmbRouter = t.router({
  postXAmzTargetFmrsServiceUpdateLocationSmb: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateLocationSmbRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateLocationSmbResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
