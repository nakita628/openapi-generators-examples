import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateFlywheelRequestSchema, CreateFlywheelResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127CreateFlywheelRouter = t.router({
  postXAmzTargetComprehend20171127CreateFlywheel: t.procedure
    .input(Schema.toStandardSchemaV1(CreateFlywheelRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateFlywheelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
