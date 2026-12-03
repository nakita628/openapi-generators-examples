import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const cripcRouter = t.router({
  postCripcCertificate: t.procedure
    .input(
      z.object({
        certificateParameters: z
          .object({
            InsuredDob: z
              .string()
              .meta({ description: 'Insured Date of Birth', examples: ['DD/MM/YYYY'] }),
            PolicyNo: z
              .string()
              .meta({ description: 'Policy Number', examples: ['3001/51962270/00/000'] }),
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
