import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteDefenseDocumentRequestSchema,
  DeleteDefenseDocumentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const deleteDisputeDefenseDocumentRouter = t.router({
  postDeleteDisputeDefenseDocument: t.procedure
    .input(DeleteDefenseDocumentRequestSchema)
    .output(DeleteDefenseDocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
