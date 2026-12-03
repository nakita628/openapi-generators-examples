import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CondensedProjectDataSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure.output(Schema.toStandardSchemaV1(CondensedProjectDataSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
