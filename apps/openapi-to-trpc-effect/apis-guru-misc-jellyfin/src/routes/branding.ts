import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BrandingOptionsSchema } from '../components'

const t = initTRPC.create()

export const BrandingRouter = t.router({
  getBrandingConfiguration: t.procedure
    .output(Schema.toStandardSchemaV1(BrandingOptionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBrandingCss: t.procedure.output(Schema.toStandardSchemaV1(Schema.String)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBrandingCssCss: t.procedure.output(Schema.toStandardSchemaV1(Schema.String)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
