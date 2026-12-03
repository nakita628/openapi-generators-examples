import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SignRequestSchema, SignResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceSignRouter = t.router({
  postXAmzTargetTrentServiceSign: t.procedure
    .input(Schema.toStandardSchemaV1(SignRequestSchema))
    .output(Schema.toStandardSchemaV1(SignResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
