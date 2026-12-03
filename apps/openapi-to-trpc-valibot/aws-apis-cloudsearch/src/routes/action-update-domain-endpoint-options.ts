import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BooleanSchema, TLSSecurityPolicySchema } from '../components'

const t = initTRPC.create()

export const ActionUpdateDomainEndpointOptionsRouter = t.router({
  getActionUpdateDomainEndpointOptions: t.procedure
    .input(
      v.object({
        DomainName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
          v.description(
            'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          ),
        ),
        DomainEndpointOptions: v.pipe(
          v.partial(
            v.object({
              EnforceHTTPS: v.intersect([
                BooleanSchema,
                v.pipe(v.any(), v.description('Whether the domain is HTTPS only enabled.')),
              ]),
              TLSSecurityPolicy: v.intersect([
                TLSSecurityPolicySchema,
                v.pipe(v.any(), v.description('The minimum required TLS version')),
              ]),
            }),
          ),
          v.description("The domain's endpoint options."),
        ),
        Action: v.literal('UpdateDomainEndpointOptions'),
        Version: v.literal('2013-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateDomainEndpointOptions: t.procedure
    .input(
      v.object({
        Action: v.literal('UpdateDomainEndpointOptions'),
        Version: v.literal('2013-01-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
