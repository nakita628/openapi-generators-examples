import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const mbcerRouter = t.router({
  postMbcerCertificate: t.procedure
    .input(
      z.object({
        certificateParameters: z
          .object({
            CertType: z
              .string()
              .meta({ description: 'Type of Certificate', examples: ['ACS,FCS,COP'] }),
            FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
            Membership_No: z.string().meta({ description: 'Membership No.', examples: ['128XX'] }),
          })
          .exactOptional(),
        consentArtifact: ConsentArtifactSchemaSchema.exactOptional(),
        format: z
          .literal('pdf')
          .meta({ description: 'The format of the certificate in response.' }),
        txnId: z
          .uuid()
          .meta({
            description:
              'A unique transaction id for this request in UUID format. It is used for tracking the request.',
            examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
