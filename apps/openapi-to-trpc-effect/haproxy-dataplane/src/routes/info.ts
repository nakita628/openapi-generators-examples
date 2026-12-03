import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InfoSchema } from '../components'

const t = initTRPC.create()

export const infoRouter = t.router({
  getInfo: t.procedure.output(Schema.toStandardSchemaV1(InfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
