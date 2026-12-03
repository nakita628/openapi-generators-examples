import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MetaSchema, RootContextSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: RootContextSchema, meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
