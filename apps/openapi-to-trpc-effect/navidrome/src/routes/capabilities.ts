import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CapabilitiesSchema } from '../components'

const t = initTRPC.create()

export const capabilitiesRouter = t.router({
  getCapabilities: t.procedure.output(Schema.toStandardSchemaV1(CapabilitiesSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
