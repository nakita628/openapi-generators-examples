import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const hlipcRouter = t.router({
  postHlipcCertificate: t.procedure
    .input(
      z.object({
        certificateParameters: z
          .object({
            PolicyNo: z.string().meta({ description: 'PolicyNo', examples: ['PolicyNo'] }),
            Val: z
              .string()
              .meta({
                description: 'Enter Value',
                examples: [
                  'Please enter EngineNumber and ChasisNumber for motor cases and MobileNumber for health cases',
                ],
              }),
            Verification: z
              .string()
              .meta({
                description: 'Verification Field',
                examples: ['EngineNumber,ChasisNumber, MobileNumber'],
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
