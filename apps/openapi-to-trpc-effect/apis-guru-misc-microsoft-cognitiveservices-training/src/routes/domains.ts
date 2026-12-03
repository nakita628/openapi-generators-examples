import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DomainSchema } from '../components'

const t = initTRPC.create()

export const domainsRouter = t.router({
  getDomains: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(DomainSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ domainId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(DomainSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
