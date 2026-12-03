import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TranslationIndexSchema } from '../components'

const t = initTRPC.create()

export const translationsJsonRouter = t.router({
  getTranslationsJson: t.procedure
    .output(Schema.toStandardSchemaV1(TranslationIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
