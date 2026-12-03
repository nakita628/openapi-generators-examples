import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FaxGetResponseSchema, FaxListResponseSchema, FaxSendRequestSchema } from '../components'

const t = initTRPC.create()

export const faxRouter = t.router({
  getFaxFaxId: t.procedure
    .input(z.object({ fax_id: z.string() }))
    .output(FaxGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFaxFaxId: t.procedure.input(z.object({ fax_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFaxFilesFaxId: t.procedure.input(z.object({ fax_id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFaxList: t.procedure
    .input(
      z.object({
        page: z.int().min(1).default(1).exactOptional(),
        page_size: z.int().min(1).max(100).default(20).exactOptional(),
      }),
    )
    .output(FaxListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFaxSend: t.procedure
    .input(FaxSendRequestSchema)
    .output(FaxGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
