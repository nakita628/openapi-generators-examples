import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AssociateWebsiteCertificateAuthorityResponseSchema } from '../components'

const t = initTRPC.create()

export const associateWebsiteCertificateAuthorityRouter = t.router({
  postAssociateWebsiteCertificateAuthority: t.procedure
    .input(
      v.object({
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the fleet.'),
        ),
        Certificate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}(\u000D?\u000A)?/,
            ),
            v.minCodePoints(1),
            v.maxCodePoints(8192),
          ),
          v.description('The root certificate of the CA.'),
        ),
        DisplayName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('The certificate name to display.'),
          ),
        ),
      }),
    )
    .output(AssociateWebsiteCertificateAuthorityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
