import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeprecateSystemTemplateRequestSchema,
  DeprecateSystemTemplateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceDeprecateSystemTemplateRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceDeprecateSystemTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(DeprecateSystemTemplateRequestSchema))
    .output(Schema.toStandardSchemaV1(DeprecateSystemTemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
