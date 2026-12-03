import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SiteVerificationWebResourceGettokenResponseSchema } from '../components'

const t = initTRPC.create()

export const tokenRouter = t.router({
  postToken: t.procedure
    .input(
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          userIp: v.string(),
          site: v.pipe(
            v.partial(
              v.object({
                identifier: v.pipe(
                  v.string(),
                  v.description(
                    'The site identifier. If the type is set to SITE, the identifier is a URL. If the type is set to INET_DOMAIN, the site identifier is a domain name.',
                  ),
                ),
                type: v.pipe(
                  v.string(),
                  v.description(
                    'The type of resource to be verified. Can be SITE or INET_DOMAIN (domain name).',
                  ),
                ),
              }),
            ),
            v.description('The site for which a verification token will be generated.'),
          ),
          verificationMethod: v.pipe(
            v.string(),
            v.description(
              "The verification method that will be used to verify this site. For sites, 'FILE' or 'META' methods may be used. For domains, only 'DNS' may be used.",
            ),
          ),
        }),
      ),
    )
    .output(SiteVerificationWebResourceGettokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
