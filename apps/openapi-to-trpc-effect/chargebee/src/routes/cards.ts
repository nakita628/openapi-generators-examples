import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CardSchema } from '../components'

const t = initTRPC.create()

export const cardsRouter = t.router({
  getCardsCustomerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'customer-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          card: CardSchema.annotate({ description: 'Resource object representing card\n' }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
