import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const slcerRouter = t.router({
  postSlcerCertificate: t.procedure
    .input(
      z.object({
        certificateParameters: z
          .object({
            UID: z.string().meta({ description: 'Aadhaar number', examples: ['123412341234'] }),
            refno: z
              .string()
              .meta({ description: 'ApplicationReferenceNo', examples: ['2126201712RES001044'] }),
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
