import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateLocationSmbRequestSchema, CreateLocationSmbResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceCreateLocationSmbRouter = t.router({
  postXAmzTargetFmrsServiceCreateLocationSmb: t.procedure
    .input(Schema.toStandardSchemaV1(CreateLocationSmbRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateLocationSmbResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
