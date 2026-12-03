import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MajorProjectSchema } from '../components'

const t = initTRPC.create()

export const majorProjectsRouter = t.router({
  getMajorProjects: t.procedure.output(z.array(MajorProjectSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
