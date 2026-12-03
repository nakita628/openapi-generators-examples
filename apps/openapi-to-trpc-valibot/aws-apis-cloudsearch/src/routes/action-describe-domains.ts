import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DomainNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeDomainsRouter = t.router({
  getActionDescribeDomains: t.procedure
    .input(
      v.object({
        DomainNames: v.optional(
          v.pipe(v.array(DomainNameSchema), v.description('A list of domain names.')),
        ),
        Action: v.literal('DescribeDomains'),
        Version: v.literal('2013-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeDomains: t.procedure
    .input(v.object({ Action: v.literal('DescribeDomains'), Version: v.literal('2013-01-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
