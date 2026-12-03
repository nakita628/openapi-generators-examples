import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { VersionResponseSchema } from '../components'

const t = initTRPC.create()

export const infoRouter = t.router({
  getInfoVersion: t.procedure.output(Schema.toStandardSchemaV1(VersionResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
