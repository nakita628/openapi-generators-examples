import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BrandingConfSchema } from '../components'

const t = initTRPC.create()

export const brandingRouter = t.router({
  getBranding: t.procedure
    .output(
      v.object({
        action: v.pipe(v.literal('getBrandingConf'), v.description('The id of the action')),
        data: v.object({ branding: BrandingConfSchema }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBranding: t.procedure
    .input(BrandingConfSchema)
    .output(
      v.object({
        action: v.pipe(v.literal('updateBRandingConf'), v.description('The id of the action')),
        data: v.object({ branding: BrandingConfSchema }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBrandingReload: t.procedure
    .output(
      v.object({
        action: v.pipe(v.literal('getBrandingConf'), v.description('The id of the action')),
        data: v.object({ branding: BrandingConfSchema }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
