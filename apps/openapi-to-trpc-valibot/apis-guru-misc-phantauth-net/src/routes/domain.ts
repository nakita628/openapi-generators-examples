import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const domainRouter = t.router({
  getDomainDomainname: t.procedure
    .input(v.object({ domainname: v.string() }))
    .output(
      v.partial(
        v.object({
          '@id': v.pipe(v.string(), v.description("The URL of the domain's JSON representation.")),
          logo: v.pipe(
            v.string(),
            v.description(
              'The URL of the domain logo. The image from this address is displayed on the webpage of the domain.',
            ),
          ),
          members: v.pipe(v.array(v.any()), v.description('The tenants included in a domain.')),
          name: v.pipe(v.string(), v.description('The displayed domain name.')),
          profile: v.pipe(v.string(), v.description("The URL of the domain's webpage.")),
          sub: v.pipe(
            v.string(),
            v.description('The fully qualified DNS name of the domain (e.g. phantauth.net).'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
