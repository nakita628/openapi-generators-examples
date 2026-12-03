import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EnvironmentSchema, ServiceSchema } from '../components'

const t = initTRPC.create()

export const linesRouter = t.router({
  getLines: t.procedure.output(EnvironmentSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLinesLineServices: t.procedure
    .input(z.object({ line: z.string() }))
    .output(z.array(ServiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
