import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NetlicensingSchema } from '../components'

const t = initTRPC.create()

export const licenseRouter = t.router({
  getLicense: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(NetlicensingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLicense: t.procedure.output(Schema.toStandardSchemaV1(NetlicensingSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLicenseLicenseNumber: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ licenseNumber: Schema.String })))
    .output(Schema.toStandardSchemaV1(NetlicensingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLicenseLicenseNumber: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ licenseNumber: Schema.String })))
    .output(Schema.toStandardSchemaV1(NetlicensingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLicenseLicenseNumber: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ licenseNumber: Schema.String })))
    .output(Schema.toStandardSchemaV1(NetlicensingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
