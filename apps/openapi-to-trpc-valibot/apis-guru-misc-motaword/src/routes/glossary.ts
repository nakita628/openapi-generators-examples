import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AccountGlossaryUploadRequestSchema, OperationStatusSchema } from '../components'

const t = initTRPC.create()

export const glossaryRouter = t.router({
  getGlossary: t.procedure.output(v.string()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGlossary: t.procedure
    .input(AccountGlossaryUploadRequestSchema)
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
