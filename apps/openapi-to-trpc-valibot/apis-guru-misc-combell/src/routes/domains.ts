import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DomainDetailSchema,
  DomainSchema,
  RegisterDomainSchema,
  TransferDomainSchema,
} from '../components'

const t = initTRPC.create()

export const domainsRouter = t.router({
  getDomains: t.procedure
    .input(
      v.partial(
        v.object({
          skip: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The number of items to skip in the resultset.'),
          ),
          take: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
            ),
          ),
        }),
      ),
    )
    .output(v.array(DomainSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsRegistrations: t.procedure.input(RegisterDomainSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDomainsTransfers: t.procedure.input(TransferDomainSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDomainsDomainName: t.procedure
    .input(
      v.object({
        domain_name: v.pipe(v.string(), v.description('The domain name')),
        domainName: v.string(),
      }),
    )
    .output(DomainDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDomainsDomainNameNameservers: t.procedure
    .input(
      v.object({
        domain_name: v.pipe(v.string(), v.description('The domain name')),
        domainName: v.string(),
        name_servers: v.optional(
          v.pipe(v.array(v.string()), v.description('List of name servers.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDomainsDomainNameRenew: t.procedure
    .input(
      v.object({
        domain_name: v.pipe(v.string(), v.description('The domain name')),
        domainName: v.string(),
        will_renew: v.optional(v.pipe(v.boolean(), v.description('Indication of renewal.'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
