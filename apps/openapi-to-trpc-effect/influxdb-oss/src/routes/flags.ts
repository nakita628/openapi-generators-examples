import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FlagsSchema } from '../components'

const t = initTRPC.create()

export const flagsRouter = t.router({
  getFlags: t.procedure.output(Schema.toStandardSchemaV1(FlagsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
