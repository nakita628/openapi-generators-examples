import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ServerVersionSchema } from '../components'

const t = initTRPC.create()

export const versionRouter = t.router({
  getVersion: t.procedure.output(Schema.toStandardSchemaV1(ServerVersionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
