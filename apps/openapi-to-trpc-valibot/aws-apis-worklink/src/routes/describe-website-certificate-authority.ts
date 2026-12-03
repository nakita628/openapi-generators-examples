import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeWebsiteCertificateAuthorityResponseSchema } from '../components'

const t = initTRPC.create()

export const describeWebsiteCertificateAuthorityRouter = t.router({
  postDescribeWebsiteCertificateAuthority: t.procedure
    .input(
      v.object({
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the fleet.'),
        ),
        WebsiteCaId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('A unique identifier for the certificate authority.'),
        ),
      }),
    )
    .output(DescribeWebsiteCertificateAuthorityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
