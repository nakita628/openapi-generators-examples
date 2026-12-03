import { os } from '@orpc/server'
import * as z from 'zod'
import { AttachmentSchema, DocumentSchema, OwnerEntitySchema } from '../components'

export const postDocuments = os
  .route({
    method: 'POST',
    path: '/documents',
    tags: ['Documents'],
    summary: 'Upload a document for verification checks',
    description:
      'Uploads a document for verification checks.\n\n Adyen uses the information from the [legal entity](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities) to run automated verification checks. If these checks fail, you will be notified to provide additional documents.\n\n You should only upload documents when Adyen requests additional information for the legal entity.\n\n >You can upload a maximum of 15 pages for photo IDs.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(DocumentSchema)
  .output(DocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentsId = os
  .route({
    method: 'GET',
    path: '/documents/{id}',
    tags: ['Documents'],
    summary: 'Get a document',
    description:
      'Returns a document.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(z.object({ id: z.string(), skipContent: z.stringbool().exactOptional() }))
  .output(DocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDocumentsId = os
  .route({
    method: 'DELETE',
    path: '/documents/{id}',
    tags: ['Documents'],
    summary: 'Delete a document',
    description:
      'Deletes a document.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
    successStatus: 204,
    successDescription:
      'No Content - look at the actual response code for the status of the request. ',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDocumentsId = os
  .route({
    method: 'PATCH',
    path: '/documents/{id}',
    tags: ['Documents'],
    summary: 'Update a document',
    description:
      'Updates a document.\n\n >You can upload a maximum of 15 pages for photo IDs.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    z.object({
      id: z.string(),
      attachment: AttachmentSchema.exactOptional(),
      attachments: z
        .array(AttachmentSchema)
        .meta({
          description:
            'Array that contains the document. The array supports multiple attachments for uploading different sides or pages of a document.',
        })
        .exactOptional(),
      creationDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The creation date of the document.', readOnly: true })
        .exactOptional(),
      description: z.string().meta({ description: 'Your description for the document.' }),
      expiryDate: z
        .string()
        .meta({
          description: 'The expiry date of the document, in YYYY-MM-DD format.',
          deprecated: true,
        })
        .exactOptional(),
      fileName: z.string().meta({ description: 'The filename of the document.' }).exactOptional(),
      issuerCountry: z
        .string()
        .meta({
          description:
            'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code where the document was issued. For example, **US**.',
          deprecated: true,
        })
        .exactOptional(),
      issuerState: z
        .string()
        .meta({
          description: 'The state or province where the document was issued (AU only).',
          deprecated: true,
        })
        .exactOptional(),
      modificationDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The modification date of the document.', readOnly: true })
        .exactOptional(),
      number: z.string().meta({ description: 'The number in the document.' }).exactOptional(),
      owner: OwnerEntitySchema.exactOptional(),
      type: z
        .enum([
          'bankStatement',
          'driversLicense',
          'identityCard',
          'nationalIdNumber',
          'passport',
          'proofOfAddress',
          'proofOfNationalIdNumber',
          'proofOfResidency',
          'registrationDocument',
          'vatDocument',
          'proofOfOrganizationTaxInfo',
          'proofOfIndividualTaxId',
          'proofOfOwnership',
          'proofOfSignatory',
          'liveSelfie',
          'proofOfIndustry',
          'constitutionalDocument',
          'proofOfFundingOrWealthSource',
          'proofOfRelationship',
          'proofOfDirector',
        ])
        .meta({
          description:
            'Type of document, used when providing an ID number or uploading a document. The possible values depend on the legal entity type.\n\n* For **organization**, the `type` values can be **proofOfAddress**, **registrationDocument**, **vatDocument**, **proofOfOrganizationTaxInfo**, **proofOfOwnership**, **proofOfIndustry**, **proofOfSignatory**, **proofOfDirector**, or **proofOfFundingOrWealthSource**.\n\n* For **individual**, the `type` values can be **identityCard**, **driversLicense**, **passport**, **liveSelfie**, **proofOfNationalIdNumber**, **proofOfResidency**, **proofOfIndustry**, **proofOfIndividualTaxId**, **proofOfFundingOrWealthSource** or **proofOfRelationship**.\n\n* For **soleProprietorship**, the `type` values can be **constitutionalDocument**, **proofOfAddress**, or **proofOfIndustry**.\n\n* For **trust**, the `type` value is **constitutionalDocument**.\n\n* For **unincorporatedPartnership**, the `type` value is **constitutionalDocument**.\n\n* Use **bankStatement** to upload documents for a [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id).',
        }),
    }),
  )
  .output(DocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
