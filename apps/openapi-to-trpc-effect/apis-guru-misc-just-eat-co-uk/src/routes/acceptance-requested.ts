import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AcceptanceRequestedSchema } from '../components'

const t = initTRPC.create()

export const acceptanceRequestedRouter = t.router({
  postAcceptanceRequested: t.procedure
    .input(Schema.toStandardSchemaV1(AcceptanceRequestedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
