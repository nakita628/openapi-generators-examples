import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FontFileSchema } from '../components'

const t = initTRPC.create()

export const FallbackFontRouter = t.router({
  getFallbackFontFonts: t.procedure.output(v.array(FontFileSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFallbackFontFontsName: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.description('The name of the fallback font file to get.')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
