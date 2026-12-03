import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SpellCheckResponseSchema } from '../components'

const t = initTRPC.create()

export const spellcheckRouter = t.router({
  getSpellcheck: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ q: Schema.String.annotate({ jsonSchemaExamples: ['evergrand stok'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpellCheckResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
