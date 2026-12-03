import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const mrcerRouter = t.router({
  postMrcerCertificate: t.procedure
    .input(
      z.object({
        certificateParameters: z
          .object({
            CERT_TYPE: z
              .string()
              .meta({
                description: 'Type of Certificate',
                examples: ['NET-I_2018,NET-II_2018,NET_2019'],
              }),
            FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
            RROLL: z.string().meta({ description: 'Roll No.', examples: ['30701002XX'] }),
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
