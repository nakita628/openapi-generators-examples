import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const bhcerRouter = t.router({
  postBhcerCertificate: t.procedure
    .input(
      z.object({
        certificateParameters: z
          .object({
            Name: z
              .string()
              .meta({ description: 'Applicant Name', examples: ['4 Characters of Name'] }),
            RefNo: z.string().meta({ description: 'Certificate Id', examples: ['XXXX/XX/2017'] }),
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
