import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CounterpartySchema, CreateCounterpartyRequestSchema } from '../components'

const t = initTRPC.create()

export const counterpartyRouter = t.router({
  postCounterparty: t.procedure
    .input(CreateCounterpartyRequestSchema)
    .output(CounterpartySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCounterpartyCounterpartyId: t.procedure
    .input(z.object({ counterparty_id: z.uuid() }))
    .output(CounterpartySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCounterpartyCounterpartyId: t.procedure
    .input(z.object({ counterparty_id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
