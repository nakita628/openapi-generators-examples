import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StatusSchema } from '../components'

const t = initTRPC.create()

export const statusPhpRouter = t.router({
  getStatusPhp: t.procedure.output(Schema.toStandardSchemaV1(StatusSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
