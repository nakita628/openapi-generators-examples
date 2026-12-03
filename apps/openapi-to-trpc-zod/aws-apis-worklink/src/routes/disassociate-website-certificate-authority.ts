import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DisassociateWebsiteCertificateAuthorityResponseSchema } from '../components'

const t = initTRPC.create()

export const disassociateWebsiteCertificateAuthorityRouter = t.router({
  postDisassociateWebsiteCertificateAuthority: t.procedure
    .input(
      z.object({
        FleetArn: z.string().min(20).max(2048).meta({ description: 'The ARN of the fleet.' }),
        WebsiteCaId: z
          .string()
          .min(1)
          .max(256)
          .meta({ description: 'A unique identifier for the CA.' }),
      }),
    )
    .output(DisassociateWebsiteCertificateAuthorityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
