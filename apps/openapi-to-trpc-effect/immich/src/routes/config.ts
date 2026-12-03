import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UserConfigDtoSchema } from '../components'

const t = initTRPC.create()

export const configRouter = t.router({
  getConfig: t.procedure.output(Schema.toStandardSchemaV1(UserConfigDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getConfigDefaults: t.procedure
    .output(Schema.toStandardSchemaV1(UserConfigDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
