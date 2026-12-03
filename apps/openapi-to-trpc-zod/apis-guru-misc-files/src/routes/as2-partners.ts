import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { As2PartnerEntitySchema } from '../components'

const t = initTRPC.create()

export const as2PartnersRouter = t.router({
  getAs2Partners: t.procedure
    .input(z.object({ cursor: z.string().exactOptional(), per_page: z.int32().exactOptional() }))
    .output(z.array(As2PartnerEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAs2Partners: t.procedure.output(As2PartnerEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAs2PartnersId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(As2PartnerEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAs2PartnersId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAs2PartnersId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(As2PartnerEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
