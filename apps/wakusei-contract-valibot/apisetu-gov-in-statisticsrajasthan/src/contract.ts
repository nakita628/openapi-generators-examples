import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postBtcerCertificate: oc
    .route({
      method: 'POST',
      path: '/btcer/certificate',
      tags: ['APIs'],
      summary: 'Birth Certificate',
      description: 'API to verify Birth Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      v.object({
        certificateParameters: v.optional(
          v.object({
            Cert_Type: v.pipe(
              v.string(),
              v.description('Type of Certificate'),
              v.metadata({ examples: ['Birth_Certificate,Still_Birth_Certificate'] }),
            ),
            DateofEvent: v.pipe(
              v.string(),
              v.description('Date of Birth'),
              v.metadata({ examples: ['dd-mm-yyyy'] }),
            ),
            RegisNumber: v.pipe(
              v.string(),
              v.description('Registration Number'),
              v.metadata({ examples: ['081290010000006003XX'] }),
            ),
            Year: v.pipe(
              v.string(),
              v.description('Year of Registration'),
              v.metadata({ examples: ['2015,2016,2017,2018,2019,2020'] }),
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
  postDtcerCertificate: oc
    .route({
      method: 'POST',
      path: '/dtcer/certificate',
      tags: ['APIs'],
      summary: 'Death Certificate',
      description: 'API to verify Death Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      v.object({
        certificateParameters: v.optional(
          v.object({
            DateofEvent: v.pipe(
              v.string(),
              v.description('Date of Death'),
              v.metadata({ examples: ['dd-mm-yyyy'] }),
            ),
            RegisNumber: v.pipe(
              v.string(),
              v.description('Registration Number'),
              v.metadata({ examples: ['081290010000006003XX'] }),
            ),
            Year: v.pipe(
              v.string(),
              v.description('Year of Registration'),
              v.metadata({ examples: ['2015,2016,2017,2018,2019,2020'] }),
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
  postRmcerCertificate: oc
    .route({
      method: 'POST',
      path: '/rmcer/certificate',
      tags: ['APIs'],
      summary: 'Marriage Certificate',
      description: 'API to verify Marriage Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      v.object({
        certificateParameters: v.optional(
          v.object({
            DateofEvent: v.pipe(
              v.string(),
              v.description('Date of Marriage'),
              v.metadata({ examples: ['dd-mm-yyyy'] }),
            ),
            RegisNumber: v.pipe(
              v.string(),
              v.description('Registration No.'),
              v.metadata({ examples: ['081290010000006003XX'] }),
            ),
            Year: v.pipe(
              v.string(),
              v.description('Year of Registration'),
              v.metadata({ examples: ['2015,2016,2017,2018,2019,2020'] }),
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
