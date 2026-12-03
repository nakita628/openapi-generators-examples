import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NetlicensingSchema } from '../components'

const t = initTRPC.create()

export const licensetemplateRouter = t.router({
  getLicensetemplate: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(NetlicensingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLicensetemplate: t.procedure
    .output(Schema.toStandardSchemaV1(NetlicensingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLicensetemplateLicenseTemplateNumber: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ licenseTemplateNumber: Schema.String })))
    .output(Schema.toStandardSchemaV1(NetlicensingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLicensetemplateLicenseTemplateNumber: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ licenseTemplateNumber: Schema.String })))
    .output(Schema.toStandardSchemaV1(NetlicensingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLicensetemplateLicenseTemplateNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          licenseTemplateNumber: Schema.String,
          forceCascade: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NetlicensingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
