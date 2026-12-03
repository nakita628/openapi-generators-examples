import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  InstallationCreateSchema,
  InstallationListingSchema,
  InstallationReadSchema,
  InstallationSchema,
  InstallationServerPublicKeyListingSchema,
} from '../components'

const t = initTRPC.create()

export const installationRouter = t.router({
  getInstallation: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(InstallationListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstallation: t.procedure
    .input(Schema.toStandardSchemaV1(InstallationSchema))
    .output(Schema.toStandardSchemaV1(InstallationCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstallationItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(InstallationReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstallationInstallationIDServerPublicKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ installationID: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(InstallationServerPublicKeyListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
