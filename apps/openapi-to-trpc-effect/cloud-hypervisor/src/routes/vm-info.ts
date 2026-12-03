import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { VmInfoSchema } from '../components'

const t = initTRPC.create()

export const vmInfoRouter = t.router({
  getVmInfo: t.procedure.output(Schema.toStandardSchemaV1(VmInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
