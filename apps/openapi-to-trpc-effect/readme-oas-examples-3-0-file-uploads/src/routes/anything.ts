import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const anythingRouter = t.router({
  postAnythingImagePng: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAnythingMultipartFormdata: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAnythingMultipartFormdata: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
