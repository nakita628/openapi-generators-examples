import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BankAccountInfoSchema,
  TransferInstrumentInfoSchema,
  TransferInstrumentSchema,
} from '../components'

const t = initTRPC.create()

export const transferInstrumentsRouter = t.router({
  postTransferInstruments: t.procedure
    .input(TransferInstrumentInfoSchema)
    .output(TransferInstrumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransferInstrumentsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(TransferInstrumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTransferInstrumentsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTransferInstrumentsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        bankAccount: BankAccountInfoSchema.meta({
          description: "Contains information about the legal entity's bank account.",
        }),
        legalEntityId: z
          .string()
          .meta({
            description:
              'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id) that owns the transfer instrument.',
          }),
        type: z
          .enum(['bankAccount', 'recurringDetail'])
          .meta({
            description: 'The type of transfer instrument.\n\nPossible value: **bankAccount**.',
          }),
      }),
    )
    .output(TransferInstrumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
