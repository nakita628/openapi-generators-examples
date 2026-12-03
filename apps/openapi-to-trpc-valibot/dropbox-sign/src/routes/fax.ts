import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FaxGetResponseSchema, FaxListResponseSchema, FaxSendRequestSchema } from '../components'

const t = initTRPC.create()

export const faxRouter = t.router({
  getFaxFaxId: t.procedure
    .input(v.object({ fax_id: v.string() }))
    .output(FaxGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFaxFaxId: t.procedure.input(v.object({ fax_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFaxFilesFaxId: t.procedure.input(v.object({ fax_id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFaxList: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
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
