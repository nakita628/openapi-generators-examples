import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ id: v.string() }))
    .output(TransferInstrumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTransferInstrumentsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTransferInstrumentsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        bankAccount: v.pipe(
          BankAccountInfoSchema,
          v.description("Contains information about the legal entity's bank account."),
        ),
        legalEntityId: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id) that owns the transfer instrument.',
          ),
        ),
        type: v.pipe(
          v.picklist(['bankAccount', 'recurringDetail']),
          v.description('The type of transfer instrument.\n\nPossible value: **bankAccount**.'),
        ),
      }),
    )
    .output(TransferInstrumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
