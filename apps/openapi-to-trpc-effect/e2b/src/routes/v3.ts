import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TemplateBuildRequestV3Schema, TemplateRequestResponseV3Schema } from '../components'

const t = initTRPC.create()

export const v3Router = t.router({
  postV3Templates: t.procedure
    .input(Schema.toStandardSchemaV1(TemplateBuildRequestV3Schema))
    .output(Schema.toStandardSchemaV1(TemplateRequestResponseV3Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
