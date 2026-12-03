import { initTRPC, TRPCError } from '@trpc/server'
import {
  SupplyDefenseDocumentRequestSchema,
  SupplyDefenseDocumentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const supplyDefenseDocumentRouter = t.router({
  postSupplyDefenseDocument: t.procedure
    .input(SupplyDefenseDocumentRequestSchema)
    .output(SupplyDefenseDocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
