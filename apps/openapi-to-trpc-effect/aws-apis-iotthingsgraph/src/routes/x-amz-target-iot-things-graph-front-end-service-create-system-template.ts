import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateSystemTemplateRequestSchema,
  CreateSystemTemplateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceCreateSystemTemplateRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceCreateSystemTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSystemTemplateRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateSystemTemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
