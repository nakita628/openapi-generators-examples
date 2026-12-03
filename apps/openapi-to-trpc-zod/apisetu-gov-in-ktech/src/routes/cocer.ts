import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const cocerRouter = t.router({
  postCocerCertificate: t.procedure
    .input(
      z.object({
        certificateParameters: z
          .object({
            cert_type: z.string().meta({ description: 'cert_type', examples: ['Registration'] }),
            company_name: z
              .string()
              .meta({ description: 'company_name', examples: ['Solution Pollution BMS'] }),
            reg_no: z
              .string()
              .meta({ description: 'reg_no', examples: ['IT/Registration/0477/2019-20'] }),
            sector: z.string().meta({ description: 'sector', examples: ['IT'] }),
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
