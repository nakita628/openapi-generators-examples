import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const lpgsvRouter = t.router({
  postLpgsvCertificate: t.procedure
    .input(
      v.object({
        certificateParameters: v.optional(
          v.object({
            DOB: v.pipe(
              v.string(),
              v.description('Date of birth in DD-MM-YYYY format'),
              v.metadata({ examples: ['31-12-1980'] }),
            ),
            FullName: v.pipe(
              v.string(),
              v.description('Full name'),
              v.metadata({ examples: ['Sunil Kumar'] }),
            ),
            GENDER: v.pipe(
              v.string(),
              v.description('Gender - M for male, F for female and O for other'),
              v.metadata({ examples: ['M'] }),
            ),
            LPGId: v.pipe(
              v.string(),
              v.description('LPG ID'),
              v.metadata({ examples: ['21100668300009481'] }),
            ),
            SVNo: v.pipe(v.string(), v.description('SV No'), v.metadata({ examples: ['1010935'] })),
            UID: v.pipe(
              v.string(),
              v.description('Aadhaar number'),
              v.metadata({ examples: ['123412341234'] }),
            ),
          }),
        ),
        consentArtifact: v.optional(ConsentArtifactSchemaSchema),
        format: v.pipe(
          v.literal('pdf'),
          v.description('The format of the certificate in response.'),
        ),
        txnId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'A unique transaction id for this request in UUID format. It is used for tracking the request.',
          ),
          v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
