import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const socerRouter = t.router({
  postSocerCertificate: t.procedure
    .input(
      z.object({
        certificateParameters: z
          .object({
            APPL_NO: z.string().meta({ description: 'Application No', examples: ['A18xxxxxx'] }),
            DOB: z.string().meta({ description: 'Date of birth', examples: ['01-01-2001'] }),
            FullName: z.string().meta({ description: 'Name', examples: ['Ashish Ranjan'] }),
            SESSION: z.string().meta({ description: 'Session', examples: ['2018 - 2019'] }),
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
