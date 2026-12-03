import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ExudeResponseBeanSchema } from '../components'

const t = initTRPC.create()

export const exudeRouter = t.router({
  postExudeTypeData: t.procedure
    .input(z.object({ type: z.string() }))
    .output(ExudeResponseBeanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExudeTypeFile: t.procedure
    .input(z.object({ type: z.string() }))
    .output(ExudeResponseBeanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
