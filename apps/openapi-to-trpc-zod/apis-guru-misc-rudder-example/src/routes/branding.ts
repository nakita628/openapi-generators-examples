import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BrandingConfSchema } from '../components'

const t = initTRPC.create()

export const brandingRouter = t.router({
  getBranding: t.procedure
    .output(
      z.object({
        action: z.literal('getBrandingConf').meta({ description: 'The id of the action' }),
        data: z.object({ branding: BrandingConfSchema }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBranding: t.procedure
    .input(BrandingConfSchema)
    .output(
      z.object({
        action: z.literal('updateBRandingConf').meta({ description: 'The id of the action' }),
        data: z.object({ branding: BrandingConfSchema }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBrandingReload: t.procedure
    .output(
      z.object({
        action: z.literal('getBrandingConf').meta({ description: 'The id of the action' }),
        data: z.object({ branding: BrandingConfSchema }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
