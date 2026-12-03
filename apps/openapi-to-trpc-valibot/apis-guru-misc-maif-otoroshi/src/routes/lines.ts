import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EnvironmentSchema, ServiceSchema } from '../components'

const t = initTRPC.create()

export const linesRouter = t.router({
  getLines: t.procedure.output(EnvironmentSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLinesLineServices: t.procedure
    .input(v.object({ line: v.string() }))
    .output(v.array(ServiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
