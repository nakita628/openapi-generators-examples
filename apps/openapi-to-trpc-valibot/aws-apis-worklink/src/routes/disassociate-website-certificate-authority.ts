import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DisassociateWebsiteCertificateAuthorityResponseSchema } from '../components'

const t = initTRPC.create()

export const disassociateWebsiteCertificateAuthorityRouter = t.router({
  postDisassociateWebsiteCertificateAuthority: t.procedure
    .input(
      v.object({
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the fleet.'),
        ),
        WebsiteCaId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('A unique identifier for the CA.'),
        ),
      }),
    )
    .output(DisassociateWebsiteCertificateAuthorityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
