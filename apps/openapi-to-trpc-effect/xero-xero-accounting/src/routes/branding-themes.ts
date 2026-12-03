import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BrandingThemesSchema, PaymentServiceSchema, PaymentServicesSchema } from '../components'

const t = initTRPC.create()

export const BrandingThemesRouter = t.router({
  getBrandingThemes: t.procedure
    .output(Schema.toStandardSchemaV1(BrandingThemesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBrandingThemesBrandingThemeID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ BrandingThemeID: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BrandingThemesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBrandingThemesBrandingThemeIDPaymentServices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ BrandingThemeID: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentServicesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBrandingThemesBrandingThemeIDPaymentServices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          BrandingThemeID: Schema.String.check(Schema.isUUID()),
          PaymentServices: Schema.optionalKey(Schema.Array(PaymentServiceSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentServicesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
