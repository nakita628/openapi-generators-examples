import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CounterpartySchema, CreateCounterpartyRequestSchema } from '../components'

const t = initTRPC.create()

export const counterpartyRouter = t.router({
  postCounterparty: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCounterpartyRequestSchema))
    .output(Schema.toStandardSchemaV1(CounterpartySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCounterpartyCounterpartyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ counterparty_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CounterpartySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCounterpartyCounterpartyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ counterparty_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
