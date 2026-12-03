import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const incerRouter = t.router({
  postIncerCertificate: t.procedure
    .input(
      z.object({
        certificateParameters: z
          .object({
            APPNO: z
              .string()
              .meta({ description: 'Application No', examples: ['AUTINCTEHC-2015-3'] }),
            CERTNO: z
              .string()
              .meta({ description: 'Certificate No', examples: ['TEHC-INCOME-2015-1'] }),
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
