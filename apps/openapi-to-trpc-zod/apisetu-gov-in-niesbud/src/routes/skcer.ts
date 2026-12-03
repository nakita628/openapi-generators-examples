import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const skcerRouter = t.router({
  postSkcerCertificate: t.procedure
    .input(
      z.object({
        certificateParameters: z
          .object({
            COURSE_NO: z
              .string()
              .meta({ description: 'CERTIFICATE NO', examples: ['2019/65404/1'] }),
            FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
            certificate_type: z
              .string()
              .meta({ description: 'CERTIFICATE TYPE', examples: ['NIESBUD,PMYUVA'] }),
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
