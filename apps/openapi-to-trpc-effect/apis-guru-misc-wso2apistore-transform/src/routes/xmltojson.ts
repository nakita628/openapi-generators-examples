import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const xmltojsonRouter = t.router({
  postXmltojson: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
