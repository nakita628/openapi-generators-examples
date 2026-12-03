import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CoreReadyToPaySchema, ReadyToPayMethodsSchema } from '../components'

const t = initTRPC.create()

export const readyToPayRouter = t.router({
  postReadyToPay: t.procedure
    .input(Schema.toStandardSchemaV1(CoreReadyToPaySchema))
    .output(Schema.toStandardSchemaV1(ReadyToPayMethodsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
