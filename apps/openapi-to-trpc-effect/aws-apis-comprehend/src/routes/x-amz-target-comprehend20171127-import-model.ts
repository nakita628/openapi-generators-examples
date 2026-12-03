import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ImportModelRequestSchema, ImportModelResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ImportModelRouter = t.router({
  postXAmzTargetComprehend20171127ImportModel: t.procedure
    .input(Schema.toStandardSchemaV1(ImportModelRequestSchema))
    .output(Schema.toStandardSchemaV1(ImportModelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
