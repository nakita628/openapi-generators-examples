import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OsBrowsersSchema } from '../components'

const t = initTRPC.create()

export const osBrowsersRouter = t.router({
  getOsBrowsers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ os: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(OsBrowsersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
