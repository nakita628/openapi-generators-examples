import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ClickwrapEntitySchema } from '../components'

const t = initTRPC.create()

export const clickwrapsRouter = t.router({
  getClickwraps: t.procedure
    .input(z.object({ cursor: z.string().exactOptional(), per_page: z.int32().exactOptional() }))
    .output(z.array(ClickwrapEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClickwraps: t.procedure.output(ClickwrapEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getClickwrapsId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(ClickwrapEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClickwrapsId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchClickwrapsId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(ClickwrapEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
