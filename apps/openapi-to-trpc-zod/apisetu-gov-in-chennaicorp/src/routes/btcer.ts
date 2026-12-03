import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const btcerRouter = t.router({
  postBtcerCertificate: t.procedure
    .input(
      z.object({
        certificateParameters: z
          .object({
            DATEOFBIRTH: z
              .string()
              .meta({ description: 'Date of Birth', examples: ['15/01/2012'] }),
            REGNO: z
              .string()
              .meta({ description: 'Registration Number', examples: ['2012/05/049/001034/0'] }),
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
