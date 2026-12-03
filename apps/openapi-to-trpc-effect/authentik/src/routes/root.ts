import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConfigSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getRootConfig: t.procedure.output(Schema.toStandardSchemaV1(ConfigSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
