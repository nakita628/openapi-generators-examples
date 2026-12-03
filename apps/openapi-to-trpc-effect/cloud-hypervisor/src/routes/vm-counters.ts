import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { VmCountersSchema } from '../components'

const t = initTRPC.create()

export const vmCountersRouter = t.router({
  getVmCounters: t.procedure.output(Schema.toStandardSchemaV1(VmCountersSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
