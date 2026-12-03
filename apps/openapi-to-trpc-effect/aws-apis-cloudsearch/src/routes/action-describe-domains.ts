import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DomainNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeDomainsRouter = t.router({
  getActionDescribeDomains: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DomainNames: Schema.optionalKey(
            Schema.Array(DomainNameSchema).annotate({ description: 'A list of domain names.' }),
          ),
          Action: Schema.Literal('DescribeDomains'),
          Version: Schema.Literal('2013-01-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeDomains: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DescribeDomains'),
          Version: Schema.Literal('2013-01-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
