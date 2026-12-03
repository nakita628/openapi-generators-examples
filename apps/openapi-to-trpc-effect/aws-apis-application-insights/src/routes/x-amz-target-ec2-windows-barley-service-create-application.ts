import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateApplicationRequestSchema, CreateApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceCreateApplicationRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceCreateApplication: t.procedure
    .input(Schema.toStandardSchemaV1(CreateApplicationRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateApplicationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
