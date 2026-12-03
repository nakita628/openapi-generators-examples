import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetSystemTemplateRequestSchema, GetSystemTemplateResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(GetSystemTemplateRequestSchema))
    .output(Schema.toStandardSchemaV1(GetSystemTemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
