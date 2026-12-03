import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ApiVersionSchema } from '../components'

const t = initTRPC.create()

export const versionRouter = t.router({
  getVersion: t.procedure.output(Schema.toStandardSchemaV1(ApiVersionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
