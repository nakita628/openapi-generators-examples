import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BrandingThemesSchema, PaymentServiceSchema, PaymentServicesSchema } from '../components'

const t = initTRPC.create()

export const BrandingThemesRouter = t.router({
  getBrandingThemes: t.procedure.output(BrandingThemesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBrandingThemesBrandingThemeID: t.procedure
    .input(z.object({ BrandingThemeID: z.uuid() }))
    .output(BrandingThemesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBrandingThemesBrandingThemeIDPaymentServices: t.procedure
    .input(z.object({ BrandingThemeID: z.uuid() }))
    .output(PaymentServicesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBrandingThemesBrandingThemeIDPaymentServices: t.procedure
    .input(
      z.object({
        BrandingThemeID: z.uuid(),
        PaymentServices: z.array(PaymentServiceSchema).exactOptional(),
      }),
    )
    .output(PaymentServicesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
