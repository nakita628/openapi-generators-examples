import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AttachmentSchema, DocumentSchema, OwnerEntitySchema } from '../components'

const t = initTRPC.create()

export const documentsRouter = t.router({
  postDocuments: t.procedure
    .input(DocumentSchema)
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsId: t.procedure
    .input(z.object({ id: z.string(), skipContent: z.boolean().exactOptional() }))
    .output(DocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDocumentsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDocumentsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        attachment: AttachmentSchema.meta({
          description: 'Object that contains the document.',
          deprecated: true,
        }).exactOptional(),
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
        owner: OwnerEntitySchema.meta({
          description: 'Contains information about the resource that owns the document.',
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
