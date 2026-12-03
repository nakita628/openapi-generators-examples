import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AssociateWebsiteAuthorizationProviderResponseSchema } from '../components'

const t = initTRPC.create()

export const associateWebsiteAuthorizationProviderRouter = t.router({
  postAssociateWebsiteAuthorizationProvider: t.procedure
    .input(
      v.object({
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the fleet.'),
        ),
        AuthorizationProviderType: v.pipe(
          v.literal('SAML'),
          v.description('The authorization provider type.'),
        ),
        DomainName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(253),
            ),
            v.description(
              'The domain name of the authorization provider. This applies only to SAML-based authorization providers.',
            ),
          ),
        ),
      }),
    )
    .output(AssociateWebsiteAuthorizationProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
