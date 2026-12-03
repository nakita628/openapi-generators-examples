import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const vhtaxRouter = t.router({
  postVhtaxCertificate: t.procedure
    .input(
      z.object({
        certificateParameters: z
          .object({
            FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
            UID: z.string().meta({ description: 'Aadhaar number', examples: ['123412341234'] }),
            chasis_no: z
              .string()
              .meta({
                description: 'Chassis No',
                examples: ['MBLKC12EFBGJ08420. As per your Vehicle Registration Certificate.'],
              }),
            reg_no: z
              .string()
              .meta({
                description: 'Vehicle Registration No',
                examples: ['DL01AA0101 As per your Vehicle Registration Certificate'],
              }),
            swd_name: z
              .string()
              .meta({
                description: 'Son / Wife / Daughter of',
                examples: ['Person Name. As per your Vehicle Registration Certificate'],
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
