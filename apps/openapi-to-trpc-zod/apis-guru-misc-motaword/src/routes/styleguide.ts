import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccountStyleGuideUploadRequestSchema, OperationStatusSchema } from '../components'

const t = initTRPC.create()

export const styleguideRouter = t.router({
  getStyleguide: t.procedure.output(z.string()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postStyleguide: t.procedure
    .input(AccountStyleGuideUploadRequestSchema)
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
