import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OBReadParty2Schema } from '../components'

const t = initTRPC.create()

export const partyRouter = t.router({
  getParty: t.procedure.output(Schema.toStandardSchemaV1(OBReadParty2Schema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
