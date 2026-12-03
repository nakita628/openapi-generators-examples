import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { WhoIsResponseSchema } from '../components'

const t = initTRPC.create()

export const whoisRouter = t.router({
  getWhoisId4n: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String })))
    .output(Schema.toStandardSchemaV1(WhoIsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
