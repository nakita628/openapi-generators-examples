import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NetlicensingSchema } from '../components'

const t = initTRPC.create()

export const licenseeRouter = t.router({
  getLicensee: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(NetlicensingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLicensee: t.procedure.output(Schema.toStandardSchemaV1(NetlicensingSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLicenseeLicenseeNumber: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ licenseeNumber: Schema.String })))
    .output(Schema.toStandardSchemaV1(NetlicensingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLicenseeLicenseeNumber: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ licenseeNumber: Schema.String })))
    .output(Schema.toStandardSchemaV1(NetlicensingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLicenseeLicenseeNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          licenseeNumber: Schema.String,
          forceCascade: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NetlicensingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLicenseeLicenseeNumberTransfer: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ licenseeNumber: Schema.String })))
    .output(Schema.toStandardSchemaV1(NetlicensingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLicenseeLicenseeNumberValidate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ licenseeNumber: Schema.String })))
    .output(Schema.toStandardSchemaV1(NetlicensingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
