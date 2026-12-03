import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postRdcerCertificate: oc
    .route({
      method: 'POST',
      path: '/rdcer/certificate',
      tags: ['APIs'],
      summary: 'Copy of Registered Deed',
      description: 'API to verify Copy of Registered Deed.',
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
            UID: v.pipe(
              v.string(),
              v.description('Aadhaar number'),
              v.metadata({ examples: ['123412341234'] }),
            ),
            final_doc_reg_no: v.pipe(
              v.string(),
              v.description('Registration No.'),
              v.metadata({ examples: ['2019/RANR/1234/BK1/1234'] }),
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
  postRegriiCertificate: oc
    .route({
      method: 'POST',
      path: '/regrii/certificate',
      tags: ['APIs'],
      summary: 'ROR Register 2',
      description: 'API to verify ROR Register 2.',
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
            regno: v.pipe(
              v.string(),
              v.description('Regitration No'),
              v.metadata({ examples: ['1'] }),
            ),
            sro_id: v.pipe(
              v.string(),
              v.description('SRO Name'),
              v.metadata({
                examples: [
                  'Barhi,Bokaro,Bundu,Chaibasa,Chakradharpur,Chandil,Chatra,Deoghar,Dhanbad,Dumka,Dumri,Garhwa,Ghatshil',
                ],
              }),
            ),
            yr: v.pipe(v.string(), v.description('Year'), v.metadata({ examples: ['20XX'] })),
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
            FullName: v.pipe(
              v.string(),
              v.description('Full name'),
              v.metadata({ examples: ['Sunil Kumar'] }),
            ),
            regno: v.pipe(
              v.string(),
              v.description('Regitration No'),
              v.metadata({ examples: ['1'] }),
            ),
            sro_id: v.pipe(
              v.string(),
              v.description('SRO Name'),
              v.metadata({
                examples: [
                  'Barhi,Bokaro,Bundu,Chaibasa,Chakradharpur,Chandil,Chatra,Deoghar,Dhanbad,Dumka,Dumri,Garhwa,Ghatshil',
                ],
              }),
            ),
            yr: v.pipe(v.string(), v.description('Year'), v.metadata({ examples: ['20XX'] })),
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
