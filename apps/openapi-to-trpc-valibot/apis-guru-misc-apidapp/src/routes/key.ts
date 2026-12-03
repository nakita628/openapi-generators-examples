import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EmptySchema } from '../components'

const t = initTRPC.create()

export const keyRouter = t.router({
  getKey: t.procedure
    .input(v.partial(v.object({ token: v.string() })))
    .output(EmptySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKey: t.procedure.output(EmptySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  optionsKey: t.procedure.output(EmptySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteKeyKey: t.procedure
    .input(v.object({ key: v.string() }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsKeyKey: t.procedure
    .input(v.object({ key: v.string() }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
