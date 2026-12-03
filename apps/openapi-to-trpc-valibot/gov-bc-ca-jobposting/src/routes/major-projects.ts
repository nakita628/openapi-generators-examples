import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MajorProjectSchema } from '../components'

const t = initTRPC.create()

export const majorProjectsRouter = t.router({
  getMajorProjects: t.procedure.output(v.array(MajorProjectSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
