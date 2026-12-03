import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const sscerRouter = t.router({
  postSscerCertificate: t.procedure
    .input(
      v.object({
        certificateParameters: v.optional(
          v.object({
            CNAME: v.pipe(
              v.string(),
              v.description('Candidate Name'),
              v.metadata({ examples: ['DEEPAK TANWAR'] }),
            ),
            ROLL: v.pipe(
              v.string(),
              v.description('ROLL Number'),
              v.metadata({ examples: ['1300009'] }),
            ),
            YEAR: v.pipe(
              v.string(),
              v.description('YEAR'),
              v.metadata({ examples: ['2018,2019,2020'] }),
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
