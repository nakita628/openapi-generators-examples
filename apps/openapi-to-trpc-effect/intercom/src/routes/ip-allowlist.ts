import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { IpAllowlistSchema } from '../components'

const t = initTRPC.create()

export const ipAllowlistRouter = t.router({
  getIpAllowlist: t.procedure.output(Schema.toStandardSchemaV1(IpAllowlistSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putIpAllowlist: t.procedure
    .input(Schema.toStandardSchemaV1(IpAllowlistSchema))
    .output(Schema.toStandardSchemaV1(IpAllowlistSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
