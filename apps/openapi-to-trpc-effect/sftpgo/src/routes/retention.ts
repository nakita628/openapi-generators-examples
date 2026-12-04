import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RetentionCheckSchema } from '../components'

const t = initTRPC.create()

export const retentionRouter = t.router({
  getRetentionUsersChecks: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(RetentionCheckSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
