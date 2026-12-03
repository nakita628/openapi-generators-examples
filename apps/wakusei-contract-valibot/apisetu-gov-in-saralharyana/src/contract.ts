import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postNbcerCertificate: oc
    .route({
      method: 'POST',
      path: '/nbcer/certificate',
      tags: ['APIs'],
      summary: 'NAC/Birth/Death Certificate',
      description: 'API to verify NAC/Birth/Death Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      v.object({
        certificateParameters: v.optional(
          v.object({
            RefNo: v.pipe(
              v.string(),
              v.description('Reference No.'),
              v.metadata({ examples: ['SRHR/2017/231234'] }),
            ),
            TokenNo: v.pipe(
              v.string(),
              v.description('Token No.'),
              v.metadata({
                examples: [
                  '2912337nNn123 or date of issue in dd/mm/yyyy format if token number is less than 8 chars',
                ],
              }),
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
    ),
}
