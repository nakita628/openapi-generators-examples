import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteLocationRequestSchema, DeleteLocationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceDeleteLocationRouter = t.router({
  postXAmzTargetFmrsServiceDeleteLocation: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteLocationRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteLocationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
