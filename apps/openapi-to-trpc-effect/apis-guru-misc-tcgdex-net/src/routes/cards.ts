import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CardResumeSchema, CardSchema } from '../components'

const t = initTRPC.create()

export const cardsRouter = t.router({
  getCards: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(CardResumeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsCardId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ cardId: Schema.String })))
    .output(Schema.toStandardSchemaV1(CardSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
