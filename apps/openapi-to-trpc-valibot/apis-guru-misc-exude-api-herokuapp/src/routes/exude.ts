import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ExudeResponseBeanSchema } from '../components'

const t = initTRPC.create()

export const exudeRouter = t.router({
  postExudeTypeData: t.procedure
    .input(v.object({ type: v.string() }))
    .output(ExudeResponseBeanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExudeTypeFile: t.procedure
    .input(v.object({ type: v.string() }))
    .output(ExudeResponseBeanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
