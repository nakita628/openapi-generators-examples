import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BrandingOptionsDtoSchema, ImageFormatSchema } from '../components'

const t = initTRPC.create()

export const BrandingRouter = t.router({
  getBrandingConfiguration: t.procedure.output(BrandingOptionsDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBrandingCss: t.procedure.output(v.string()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBrandingCssCss: t.procedure.output(v.string()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBrandingSplashscreen: t.procedure
    .input(v.partial(v.object({ tag: v.string(), format: ImageFormatSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBrandingSplashscreen: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteBrandingSplashscreen: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
