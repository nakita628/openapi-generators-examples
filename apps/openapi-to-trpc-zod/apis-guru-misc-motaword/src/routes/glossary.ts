import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccountGlossaryUploadRequestSchema, OperationStatusSchema } from '../components'

const t = initTRPC.create()

export const glossaryRouter = t.router({
  getGlossary: t.procedure.output(z.string()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGlossary: t.procedure
    .input(AccountGlossaryUploadRequestSchema)
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
