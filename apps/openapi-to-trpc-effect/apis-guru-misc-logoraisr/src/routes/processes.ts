import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ProcessSchema } from '../components'

const t = initTRPC.create()

export const processesRouter = t.router({
  getProcesses: t.procedure.output(Schema.toStandardSchemaV1(ProcessSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
