import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const nbcerRouter = t.router({
  postNbcerCertificate: t.procedure
    .input(
      z.object({
        certificateParameters: z
          .object({
            RefNo: z
              .string()
              .meta({ description: 'Reference No.', examples: ['SRHR/2017/231234'] }),
            TokenNo: z
              .string()
              .meta({
                description: 'Token No.',
                examples: [
                  '2912337nNn123 or date of issue in dd/mm/yyyy format if token number is less than 8 chars',
                ],
              }),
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
