import { os } from '@orpc/server'
import * as v from 'valibot'
import { ConsentArtifactSchemaSchema } from '../components'

export const postEwcerCertificate = os
  .route({
    method: 'POST',
    path: '/ewcer/certificate',
    tags: ['APIs'],
    summary: 'Economically Weaker Section Certificate',
    description: 'API to verify Economically Weaker Section Certificate.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    v.object({
      certificateParameters: v.optional(
        v.object({
          RefNo: v.pipe(
            v.string(),
            v.description('Application Reference Number'),
            v.metadata({ examples: ['Ex. JHRC/2018/236543'] }),
          ),
          TokenNo: v.pipe(
            v.string(),
            v.description('Certificate Token Number'),
            v.metadata({
              examples: [
                'Ex. 2924637nNv839 or date of issue in dd/mm/yyyy. if tokan number is less than 8 chars',
              ],
            }),
          ),
        }),
      ),
      consentArtifact: v.optional(ConsentArtifactSchemaSchema),
      format: v.pipe(v.literal('pdf'), v.description('The format of the certificate in response.')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
