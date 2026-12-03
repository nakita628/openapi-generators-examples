import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EmptySchema } from '../components'

const t = initTRPC.create()

export const keyRouter = t.router({
  getKey: t.procedure
    .input(z.object({ token: z.string().exactOptional() }))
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
    .input(z.object({ key: z.string() }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsKeyKey: t.procedure
    .input(z.object({ key: z.string() }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
