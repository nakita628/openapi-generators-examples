import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postDrvlcCertificate: oc
    .route({
      method: 'POST',
      path: '/drvlc/certificate',
      tags: ['APIs'],
      summary: 'Driving License',
      description: 'API to verify Driving License.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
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
            UID: v.pipe(
              v.string(),
              v.description('Aadhaar number'),
              v.metadata({ examples: ['123412341234'] }),
            ),
            dlno: v.pipe(
              v.string(),
              v.description('Driving License No'),
              v.metadata({ examples: ['TN0119920009646. As per your Driving License.'] }),
            ),
          }),
        ),
        consentArtifact: v.optional(ConsentArtifactSchemaSchema),
        format: v.pipe(
          v.picklist(['xml', 'pdf']),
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
  postFitcerCertificate: oc
    .route({
      method: 'POST',
      path: '/fitcer/certificate',
      tags: ['APIs'],
      summary: 'Fitness Certificate',
      description: 'API to verify Fitness Certificate.',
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
            chasis_no: v.pipe(
              v.string(),
              v.description('Chassis No'),
              v.metadata({ examples: ['MBLKC12EFBGJ08420'] }),
            ),
            reg_no: v.pipe(
              v.string(),
              v.description('Vehicle Registration No'),
              v.metadata({ examples: ['DL01AA0101'] }),
            ),
            swd_name: v.pipe(
              v.string(),
              v.description('Son / Wife / Daughter of'),
              v.metadata({ examples: ['Person Name'] }),
            ),
          }),
        ),
        consentArtifact: v.optional(ConsentArtifactSchemaSchema),
        format: v.pipe(
          v.picklist(['xml', 'pdf']),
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
  postRvcerCertificate: oc
    .route({
      method: 'POST',
      path: '/rvcer/certificate',
      tags: ['APIs'],
      summary: 'Registration of Vehicles',
      description: 'API to verify Registration of Vehicles.',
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
            chasis_no: v.pipe(
              v.string(),
              v.description('Chassis No'),
              v.metadata({
                examples: ['MBLKC12EFBGJ08420. As per your Vehicle Registration Certificate.'],
              }),
            ),
            reg_no: v.pipe(
              v.string(),
              v.description('Registration No'),
              v.metadata({
                examples: ['DL01AA0101. As per your Vehicle Registration Certificate.'],
              }),
            ),
          }),
        ),
        consentArtifact: v.optional(ConsentArtifactSchemaSchema),
        format: v.pipe(
          v.picklist(['xml', 'pdf']),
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
  postVhinscCertificate: oc
    .route({
      method: 'POST',
      path: '/vhinsc/certificate',
      tags: ['APIs'],
      summary: 'Vehicle Insurance Certificate',
      description: 'API to verify Vehicle Insurance Certificate.',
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
            chasis_no: v.pipe(
              v.string(),
              v.description('Chassis No'),
              v.metadata({ examples: ['MA3EJKD1S00A06535'] }),
            ),
            reg_no: v.pipe(
              v.string(),
              v.description('Vehicle Registration No'),
              v.metadata({ examples: ['DL01AA0101'] }),
            ),
            swd_name: v.pipe(
              v.string(),
              v.description('Son / Wife / Daughter of'),
              v.metadata({ examples: ['Veer Pratap Singh'] }),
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
  postVhtaxCertificate: oc
    .route({
      method: 'POST',
      path: '/vhtax/certificate',
      tags: ['APIs'],
      summary: 'Vehicle Tax Receipt',
      description: 'API to verify Vehicle Tax Receipt.',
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
            chasis_no: v.pipe(
              v.string(),
              v.description('Chassis No'),
              v.metadata({
                examples: ['MBLKC12EFBGJ08420. As per your Vehicle Registration Certificate.'],
              }),
            ),
            reg_no: v.pipe(
              v.string(),
              v.description('Vehicle Registration No'),
              v.metadata({ examples: ['DL01AA0101 As per your Vehicle Registration Certificate'] }),
            ),
            swd_name: v.pipe(
              v.string(),
              v.description('Son / Wife / Daughter of'),
              v.metadata({
                examples: ['Person Name. As per your Vehicle Registration Certificate'],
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
