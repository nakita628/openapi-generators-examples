import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ id: v.string(), skipContent: v.optional(v.boolean()) }))
    .output(DocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDocumentsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDocumentsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        attachment: v.optional(
          v.pipe(
            AttachmentSchema,
            v.description('Object that contains the document.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        attachments: v.optional(
          v.pipe(
            v.array(AttachmentSchema),
            v.description(
              'Array that contains the document. The array supports multiple attachments for uploading different sides or pages of a document.',
            ),
          ),
        ),
        creationDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The creation date of the document.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.pipe(v.string(), v.description('Your description for the document.')),
        expiryDate: v.optional(
          v.pipe(
            v.string(),
            v.description('The expiry date of the document, in YYYY-MM-DD format.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        fileName: v.optional(v.pipe(v.string(), v.description('The filename of the document.'))),
        issuerCountry: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code where the document was issued. For example, **US**.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        issuerState: v.optional(
          v.pipe(
            v.string(),
            v.description('The state or province where the document was issued (AU only).'),
            v.metadata({ deprecated: true }),
          ),
        ),
        modificationDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The modification date of the document.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        number: v.optional(v.pipe(v.string(), v.description('The number in the document.'))),
        owner: v.optional(
          v.pipe(
            OwnerEntitySchema,
            v.description('Contains information about the resource that owns the document.'),
          ),
        ),
        type: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'Type of document, used when providing an ID number or uploading a document. The possible values depend on the legal entity type.\n\n* For **organization**, the `type` values can be **proofOfAddress**, **registrationDocument**, **vatDocument**, **proofOfOrganizationTaxInfo**, **proofOfOwnership**, **proofOfIndustry**, **proofOfSignatory**, **proofOfDirector**, or **proofOfFundingOrWealthSource**.\n\n* For **individual**, the `type` values can be **identityCard**, **driversLicense**, **passport**, **liveSelfie**, **proofOfNationalIdNumber**, **proofOfResidency**, **proofOfIndustry**, **proofOfIndividualTaxId**, **proofOfFundingOrWealthSource** or **proofOfRelationship**.\n\n* For **soleProprietorship**, the `type` values can be **constitutionalDocument**, **proofOfAddress**, or **proofOfIndustry**.\n\n* For **trust**, the `type` value is **constitutionalDocument**.\n\n* For **unincorporatedPartnership**, the `type` value is **constitutionalDocument**.\n\n* Use **bankStatement** to upload documents for a [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id).',
          ),
        ),
      }),
    )
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
