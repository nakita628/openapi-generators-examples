import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  UserCreditCardAddResponseSchema,
  UserCreditCardDeleteResponseSchema,
  UserCreditCardUpdateResponseSchema,
  UserCreditCardsListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const cardRouter = t.router({
  getCard: t.procedure.output(UserCreditCardsListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCard: t.procedure.output(UserCreditCardAddResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putCardCardId: t.procedure
    .input(z.object({ card_id: z.string() }))
    .output(UserCreditCardUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardCardId: t.procedure
    .input(z.object({ card_id: z.string() }))
    .output(UserCreditCardDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
