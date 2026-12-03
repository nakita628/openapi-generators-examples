import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const twipcRouter = t.router({
  postTwipcCertificate: t.procedure
    .input(
      z.object({
        certificateParameters: z
          .object({
            INSCODE: z.string().meta({ description: 'INSCODE', examples: ['99999999'] }),
            POLNO: z.string().meta({ description: 'POLNO', examples: ['215700/31/2020/211'] }),
            STARTDT: z.string().meta({ description: 'STARTDT', examples: ['13-APR-2019'] }),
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
