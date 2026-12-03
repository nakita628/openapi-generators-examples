import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteShareholderRequestSchema, GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const deleteShareholdersRouter = t.router({
  postDeleteShareholders: t.procedure
    .input(DeleteShareholderRequestSchema)
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
