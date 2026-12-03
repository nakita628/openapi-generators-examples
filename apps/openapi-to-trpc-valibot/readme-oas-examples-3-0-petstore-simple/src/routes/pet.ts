import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const petRouter = t.router({
  getPetId: t.procedure.input(v.object({ id: v.pipe(v.number(), v.integer()) })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putPetId: t.procedure.input(v.object({ id: v.pipe(v.number(), v.integer()) })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
