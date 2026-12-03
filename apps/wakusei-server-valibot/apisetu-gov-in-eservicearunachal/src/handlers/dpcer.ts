import { os } from '@orpc/server'
import * as v from 'valibot'
import { ConsentArtifactSchemaSchema } from '../components'

export const postDpcerCertificate = os
  .route({
    method: 'POST',
    path: '/dpcer/certificate',
    tags: ['APIs'],
    summary: 'Dependency Certificate',
    description: 'API to verify Dependency Certificate.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    v.object({
      certificateParameters: v.optional(
        v.object({
          FullName: v.pipe(
            v.string(),
            v.description('Full name'),
            v.metadata({ examples: ['Sunil Kumar'] }),
          ),
          RefNo: v.pipe(
            v.string(),
            v.description('Certificate Reference No'),
            v.metadata({ examples: ['eService Certificate No like ARSTC/2018/005241'] }),
          ),
          TokenNo: v.pipe(
            v.string(),
            v.description('Token No'),
            v.metadata({ examples: ['Printed on the bottom of the certificate like 8624'] }),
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
