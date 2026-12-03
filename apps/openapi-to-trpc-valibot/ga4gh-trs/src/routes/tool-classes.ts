import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ToolClassSchema } from '../components'

const t = initTRPC.create()

export const toolClassesRouter = t.router({
  getToolClasses: t.procedure.output(v.array(ToolClassSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
