import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        skip: z
          .int32()
          .meta({ description: 'The number of items to skip in the resultset.' })
          .exactOptional(),
        take: z
          .int32()
          .meta({
            description:
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          })
          .exactOptional(),
      }),
    )
    .output(z.array(DomainSchema))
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
      z.object({
        domain_name: z.string().meta({ description: 'The domain name' }),
        domainName: z.string(),
      }),
    )
    .output(DomainDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDomainsDomainNameNameservers: t.procedure
    .input(
      z.object({
        domain_name: z.string().meta({ description: 'The domain name' }),
        domainName: z.string(),
        name_servers: z
          .array(z.string())
          .meta({ description: 'List of name servers.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDomainsDomainNameRenew: t.procedure
    .input(
      z.object({
        domain_name: z.string().meta({ description: 'The domain name' }),
        domainName: z.string(),
        will_renew: z.boolean().meta({ description: 'Indication of renewal.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
