import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ToolClassSchema } from '../components'

const t = initTRPC.create()

export const toolClassesRouter = t.router({
  getToolClasses: t.procedure.output(z.array(ToolClassSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
