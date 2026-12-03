import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FontFileSchema } from '../components'

const t = initTRPC.create()

export const FallbackFontRouter = t.router({
  getFallbackFontFonts: t.procedure.output(z.array(FontFileSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFallbackFontFontsName: t.procedure.input(z.object({ name: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
