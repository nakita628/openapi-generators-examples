import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FontFileSchema } from '../components'

const t = initTRPC.create()

export const FallbackFontRouter = t.router({
  getFallbackFontFonts: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(FontFileSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFallbackFontFontsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'The name of the fallback font file to get.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
