import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { VersionInfoSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure.output(Schema.toStandardSchemaV1(VersionInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
