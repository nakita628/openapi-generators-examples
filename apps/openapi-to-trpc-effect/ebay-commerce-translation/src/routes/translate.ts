import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TranslateRequestSchema, TranslateResponseSchema } from '../components'

const t = initTRPC.create()

export const translateRouter = t.router({
  postTranslate: t.procedure
    .input(Schema.toStandardSchemaV1(TranslateRequestSchema))
    .output(Schema.toStandardSchemaV1(TranslateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
