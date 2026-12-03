import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateComponentRequestSchema, CreateComponentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceCreateComponentRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceCreateComponent: t.procedure
    .input(Schema.toStandardSchemaV1(CreateComponentRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateComponentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
