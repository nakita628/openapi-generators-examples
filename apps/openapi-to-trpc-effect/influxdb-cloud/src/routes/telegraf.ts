import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TelegrafPluginsSchema } from '../components'

const t = initTRPC.create()

export const telegrafRouter = t.router({
  getTelegrafPlugins: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(TelegrafPluginsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
