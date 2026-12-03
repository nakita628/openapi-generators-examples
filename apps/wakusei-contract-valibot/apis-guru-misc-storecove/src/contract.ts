import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AdditionalTaxIdentifierSchema,
  AdministrationSchema,
  CorpPassCreateSchema,
  CountrySchema,
  CountrySpecificationsSchema,
  DiscoverableParticipantSchema,
  DiscoveredParticipantSchema,
  DocumentSubmissionEvidenceSchema,
  DocumentSubmissionResultSchema,
  DocumentSubmissionSchema,
  InvoiceRecipientPreflightSchema,
  InvoiceSubmissionEvidenceSchema,
  InvoiceSubmissionResultSchema,
  InvoiceSubmissionSchema,
  LegalEntityCreateSchema,
  LegalEntitySchema,
  PeppolIdentifierSchema,
  PreflightInvoiceRecipientResultSchema,
  PurchaseInvoiceSchema,
  PurchaseInvoiceUblSchema,
  ReaSchema,
  ReceivedDocumentCreateSchema,
  ReceivedDocumentSchema,
  WebhookInstanceSchema,
} from './components'

export const contract = {
  postDiscoveryExists: oc
    .route({
      method: 'POST',
      path: '/discovery/exists',
      tags: ['Discovery'],
      summary: 'Discover Network Participant Existence',
      description: 'Discover if a network participant exists.',
      successDescription: 'Success',
    })
    .input(DiscoverableParticipantSchema)
    .output(DiscoveredParticipantSchema),
  getDiscoveryIdentifiers: oc
    .route({
      method: 'GET',
      path: '/discovery/identifiers',
      tags: ['Discovery'],
      summary: 'Discover Country Identifiers ** EXPERIMENTAL',
      description:
        'Discover the identifiers used in each country, for routing, for legal identification as well as for tax identification purposes. We are currently testing this endpoint with selected Customers. If you would like to participate, please contact us.',
      successDescription: 'Success',
    })
    .output(CountrySpecificationsSchema),
  postDiscoveryReceives: oc
    .route({
      method: 'POST',
      path: '/discovery/receives',
      tags: ['Discovery'],
      summary: 'Disover Network Participant',
      description: 'Discover a network participant and capabilities.',
      successDescription: 'Success',
    })
    .input(DiscoverableParticipantSchema)
    .output(DiscoveredParticipantSchema),
  postDocumentSubmissions: oc
    .route({
      method: 'POST',
      path: '/document_submissions',
      tags: ['DocumentSubmissions'],
      summary: 'Submit a new document.',
      description:
        'Submit a document for delivery. This endpoint will replaces the /invoice_submissions endpoint which will soon be deprecated.',
      successDescription: 'Success',
    })
    .input(DocumentSubmissionSchema)
    .output(DocumentSubmissionResultSchema),
  getDocumentSubmissionsGuidEvidenceEvidenceType: oc
    .route({
      method: 'GET',
      path: '/document_submissions/{guid}/evidence/{evidence_type}',
      tags: ['DocumentSubmissions'],
      summary: 'Get DocumentSubmission Evidence',
      description: 'Get evidence for a DocumentSubmission by GUID with corresponding status',
      successDescription: 'Success',
    })
    .input(
      v.object({
        guid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        evidence_type: v.optional(v.picklist(['sending', 'clearing']), 'sending'),
      }),
    )
    .output(DocumentSubmissionEvidenceSchema),
  postInvoiceSubmissions: oc
    .route({
      method: 'POST',
      path: '/invoice_submissions',
      tags: ['InvoiceSubmissions'],
      summary: 'Submit a new invoice',
      description:
        'DEPRECATED. Use the new /document_submissions endpoint. Submit an invoice for delivery.',
      successDescription: 'Success',
    })
    .input(InvoiceSubmissionSchema)
    .output(InvoiceSubmissionResultSchema),
  postInvoiceSubmissionsPreflight: oc
    .route({
      method: 'POST',
      path: '/invoice_submissions/preflight',
      tags: ['InvoiceSubmissions'],
      summary: 'DEPRECATED. Preflight an invoice recipient',
      description:
        'Deprecated. Use the new /discovery endpoint. Check whether Storecove can deliver an invoice for a list of ids.',
      successDescription: 'Success',
    })
    .input(InvoiceRecipientPreflightSchema)
    .output(PreflightInvoiceRecipientResultSchema),
  getInvoiceSubmissionsGuidEvidence: oc
    .route({
      method: 'GET',
      path: '/invoice_submissions/{guid}/evidence',
      tags: ['InvoiceSubmissions'],
      summary: 'DEPRECATED. Get InvoiceSubmission Evidence',
      description:
        'Deprecated. Use the new /document_submissions/{guid}/evidence endpoint. Get evidence for an InvoiceSubmission by GUID with corresponding status',
      successDescription: 'Success',
    })
    .input(
      v.object({
        guid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(InvoiceSubmissionEvidenceSchema),
  postLegalEntities: oc
    .route({
      method: 'POST',
      path: '/legal_entities',
      tags: ['LegalEntities'],
      summary: 'Create a new LegalEntity',
      description: 'Create a new LegalEntity.',
      successDescription: 'Success',
    })
    .input(LegalEntityCreateSchema)
    .output(LegalEntitySchema),
  getLegalEntitiesId: oc
    .route({
      method: 'GET',
      path: '/legal_entities/{id}',
      tags: ['LegalEntities'],
      summary: 'Get LegalEntity',
      description: 'Get a specific LegalEntity.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(LegalEntitySchema),
  deleteLegalEntitiesId: oc
    .route({
      method: 'DELETE',
      path: '/legal_entities/{id}',
      tags: ['LegalEntities'],
      summary: 'Delete LegalEntity',
      description: 'Delete a specific LegalEntity.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  patchLegalEntitiesId: oc
    .route({
      method: 'PATCH',
      path: '/legal_entities/{id}',
      tags: ['LegalEntities'],
      summary: 'Update LegalEntity',
      description: 'Update a specific LegalEntity.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        advertisements: v.optional(
          v.pipe(
            v.optional(
              v.array(
                v.pipe(
                  v.picklist([
                    'invoice',
                    'invoice_response',
                    'order',
                    'ordering',
                    'order_response',
                  ]),
                  v.description('A document type to advertise.'),
                ),
              ),
              ['invoice'],
            ),
            v.description(
              'A list of document types to advertise. Use if this LegalEntity needs the ability to receive more than only invoice documents.',
            ),
          ),
        ),
        city: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(64)),
            v.description('The city.'),
          ),
        ),
        country: v.optional(CountrySchema),
        county: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('County, if applicable')),
        ),
        line1: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(192)),
            v.description('The first address line.'),
          ),
        ),
        line2: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(192)),
            v.description('The second address line, if applicable'),
          ),
        ),
        party_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(64)),
            v.description('The name of the company.'),
          ),
        ),
        public: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              'Whether or not this LegalEntity is public. Public means it will be listed in the PEPPOL directory at https://directory.peppol.eu/ which is normally what you want. If you have a good reason to not want the LegalEntity listed, provide false. This property is ignored when for country SG, where it is always true.',
            ),
          ),
        ),
        rea: v.optional(ReaSchema),
        smart_inbox: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'DEPRECATED. Use the <<_openapi_receiveddocuments_resource>> endpoint. The email address of the Smart Inbox for this LegalEntity.',
            ),
          ),
        ),
        tenant_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(64)),
            v.description(
              'The id of the tenant, to be used in case of multi-tenant solutions. This property will included in webhook events.',
            ),
          ),
        ),
        third_party_password: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(64)),
            v.description(
              'The password to use to authenticate to a system through which to send the document, or to obtain tax authority approval to send it. This field is currently relevant only for India and mandatory when creating an IN LegalEntity.',
            ),
          ),
        ),
        third_party_username: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(64)),
            v.description(
              'The username to use to authenticate to a system through which to send the document, or to obtain tax authority approval to send it. This field is currently relevant only for India and mandatory when creating an IN LegalEntity.',
            ),
          ),
        ),
        zip: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(32)),
            v.description('The zipcode.'),
          ),
        ),
      }),
    )
    .output(LegalEntitySchema),
  postLegalEntitiesLegalEntityIdAdditionalTaxIdentifiers: oc
    .route({
      method: 'POST',
      path: '/legal_entities/{legal_entity_id}/additional_tax_identifiers',
      tags: ['AdditionalTaxIdentifiers'],
      summary: 'Create a new AdditionalTaxIdentifier',
      description:
        "Create a new AdditionalTaxIdentifier. An AdditionalTaxIdentifier is a seconday tax identifier that is used inside the EU when sending invoices to consumers. In that case, the VAT of the receiving country is used and if the sender has a local VAT identifier, that is used to identifiy the sender, instead of the sender's origin country VAT number. To use these identifiers, use the invoice.consumerTaxMode = true property.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        legal_entity_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        country: v.pipe(
          v.pipe(v.string(), v.codePoints(2)),
          v.description(
            'The ISO3166 country code to use this identifier for in case of consumerTaxMode.',
          ),
        ),
        county: v.optional(
          v.pipe(
            v.pipe(v.string(), v.codePoints(2)),
            v.description(
              'The county/state inside the country code to use this identifier for in case of consumerTaxMode. Leave empty to create an additional tax identifier for the entire country. For India, use the two last characters of ISO 3166-2:IN (https://en.wikipedia.org/wiki/States_and_union_territories_of_India).',
            ),
          ),
        ),
        identifier: v.pipe(v.string(), v.description('The identifier.')),
        scheme: v.pipe(
          v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(64)),
          v.description('The scheme of the identifier.'),
        ),
        superscheme: v.pipe(
          v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(64)),
          v.description(
            'The superscheme of the identifier. Should always be "iso6523-actorid-upis".',
          ),
        ),
        third_party_password: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(64)),
            v.description(
              'The password to use to authenticate to a system through which to send the document, or to obtain tax authority approval to send it. This field is currently relevant only for India and mandatory when creating an IN tax identifier.',
            ),
          ),
        ),
        third_party_username: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(64)),
            v.description(
              'The username to use to authenticate to a system through which to send the document, or to obtain tax authority approval to send it. This field is currently relevant only for India and mandatory when creating an IN tax identifier.',
            ),
          ),
        ),
      }),
    )
    .output(AdditionalTaxIdentifierSchema),
  getLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersId: oc
    .route({
      method: 'GET',
      path: '/legal_entities/{legal_entity_id}/additional_tax_identifiers/{id}',
      tags: ['AdditionalTaxIdentifiers'],
      summary: 'Get AdditionalTaxIdentifier',
      description: 'Get an AdditionalTaxIdentifier',
      successDescription: 'Success',
    })
    .input(
      v.object({
        legal_entity_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(AdditionalTaxIdentifierSchema),
  deleteLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersId: oc
    .route({
      method: 'DELETE',
      path: '/legal_entities/{legal_entity_id}/additional_tax_identifiers/{id}',
      tags: ['AdditionalTaxIdentifiers'],
      summary: 'Delete AdditionalTaxIdentifier',
      description: 'Delete an AdditionalTaxIdentifier',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        legal_entity_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  patchLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersId: oc
    .route({
      method: 'PATCH',
      path: '/legal_entities/{legal_entity_id}/additional_tax_identifiers/{id}',
      tags: ['AdditionalTaxIdentifiers'],
      summary: 'Update AdditionalTaxIdentifier',
      description: 'Update an AdditionalTaxIdentifier',
      successDescription: 'Success',
    })
    .input(
      v.object({
        legal_entity_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        identifier: v.pipe(v.string(), v.description('The identifier.')),
        third_party_password: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(64)),
            v.description(
              'The password to use to authenticate to a system through which to send the document, or to obtain tax authority approval to send it. This field is currently relevant only for India and mandatory when creating an IN tax identifier.',
            ),
          ),
        ),
        third_party_username: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(64)),
            v.description(
              'The username to use to authenticate to a system through which to send the document, or to obtain tax authority approval to send it. This field is currently relevant only for India and mandatory when creating an IN tax identifier.',
            ),
          ),
        ),
      }),
    )
    .output(AdditionalTaxIdentifierSchema),
  postLegalEntitiesLegalEntityIdAdministrations: oc
    .route({
      method: 'POST',
      path: '/legal_entities/{legal_entity_id}/administrations',
      tags: ['Administrations'],
      summary: 'Create a new Administration',
      description:
        'Deprecated. Create a new Administration. An Administration is an email destination for purchase invoices.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        legal_entity_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        email: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(128)),
            v.description('The email address to send the received document to'),
          ),
        ),
        package_version: v.optional(
          v.pipe(
            v.optional(v.picklist(['peppol_bis_v3', 'aunz', 'sg']), 'peppol_bis_v3'),
            v.description('The version of the package.'),
          ),
        ),
        packaging: v.optional(
          v.pipe(
            v.optional(v.literal('ubl'), 'ubl'),
            v.description('How to package the purchase invoice.'),
          ),
        ),
        sender_email_identity_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The id of the SenderEmailIdentity. If not provided, the Storecove default sender will be used',
            ),
          ),
        ),
      }),
    )
    .output(AdministrationSchema),
  getLegalEntitiesLegalEntityIdAdministrationsId: oc
    .route({
      method: 'GET',
      path: '/legal_entities/{legal_entity_id}/administrations/{id}',
      tags: ['Administrations'],
      summary: 'Get Administration',
      description: 'Deprecated. Get an Administration',
      successDescription: 'Success',
    })
    .input(
      v.object({
        legal_entity_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(AdministrationSchema),
  deleteLegalEntitiesLegalEntityIdAdministrationsId: oc
    .route({
      method: 'DELETE',
      path: '/legal_entities/{legal_entity_id}/administrations/{id}',
      tags: ['Administrations'],
      summary: 'Delete Administration',
      description: 'Deprecated. Delete an Administration',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        legal_entity_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  patchLegalEntitiesLegalEntityIdAdministrationsId: oc
    .route({
      method: 'PATCH',
      path: '/legal_entities/{legal_entity_id}/administrations/{id}',
      tags: ['Administrations'],
      summary: 'Update Administration',
      description: 'Deprecated. Update an Administration',
      successDescription: 'Success',
    })
    .input(
      v.object({
        legal_entity_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        email: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(128)),
            v.description('The email address to send the received document to'),
          ),
        ),
        package_version: v.optional(
          v.pipe(
            v.picklist(['peppol_bis_v3', 'aunz', 'sg']),
            v.description('The version of the package.'),
          ),
        ),
        packaging: v.optional(
          v.pipe(v.literal('ubl'), v.description('How to package the purchase invoice.')),
        ),
        sender_email_identity_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The id of the SenderEmailIdentity. If not provided, the Storecove default sender will be used',
            ),
          ),
        ),
      }),
    )
    .output(AdministrationSchema),
  postLegalEntitiesLegalEntityIdPeppolIdentifiers: oc
    .route({
      method: 'POST',
      path: '/legal_entities/{legal_entity_id}/peppol_identifiers',
      tags: ['PeppolIdentifiers'],
      summary: 'Create a new PeppolIdentifier',
      description:
        'Create a brand new new PeppolIdentifier. For <<_sg_singapore>>, special rules apply.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        legal_entity_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        corppass: v.optional(CorpPassCreateSchema),
        identifier: v.pipe(
          v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(64)),
          v.description('The identifier.'),
        ),
        scheme: v.pipe(
          v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(64)),
          v.description(
            'The scheme of the identifier. See <<_receiver_identifiers_list>> for a list.',
          ),
        ),
        superscheme: v.pipe(
          v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(64)),
          v.description(
            'The superscheme of the identifier. Should always be "iso6523-actorid-upis".',
          ),
        ),
      }),
    )
    .output(PeppolIdentifierSchema),
  deleteLegalEntitiesLegalEntityIdPeppolIdentifiersSuperschemeSchemeIdentifier: oc
    .route({
      method: 'DELETE',
      path: '/legal_entities/{legal_entity_id}/peppol_identifiers/{superscheme}/{scheme}/{identifier}',
      tags: ['PeppolIdentifiers'],
      summary: 'Delete PeppolIdentifier',
      description: 'Delete a PeppolIdentifier.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        legal_entity_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        superscheme: v.string(),
        scheme: v.string(),
        identifier: v.string(),
      }),
    ),
  postLegalEntitiesLegalEntityIdReceivedDocuments: oc
    .route({
      method: 'POST',
      path: '/legal_entities/{legal_entity_id}/received_documents',
      tags: ['ReceivedDocuments'],
      summary: 'Receive a new Document',
      description: 'DEPRECATED - use new path /received_documents. Receive a new Document.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        legal_entity_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        document: v.optional(v.pipe(v.string(), v.description('The Base64 encoded document.'))),
        parseStrategy: v.optional(
          v.pipe(v.literal('rfc822'), v.description('The attachment content type (mime type).')),
        ),
      }),
    )
    .output(ReceivedDocumentSchema),
  getPurchaseInvoicesGuid: oc
    .route({
      method: 'GET',
      path: '/purchase_invoices/{guid}',
      tags: ['PurchaseInvoices'],
      summary: 'Get Purchase invoice data as JSON',
      description: 'Get a specific PurchaseInvoice, in JSON format.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        guid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        pmv: v.optional(v.optional(v.string(), '1.0')),
      }),
    )
    .output(PurchaseInvoiceSchema),
  getPurchaseInvoicesGuidPackaging: oc
    .route({
      method: 'GET',
      path: '/purchase_invoices/{guid}/{packaging}',
      tags: ['PurchaseInvoices'],
      summary: 'Get Purchase invoice data in a selectable format',
      description: 'Get a specific PurchaseInvoice.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        guid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        packaging: v.optional(v.picklist(['json', 'ubl', 'original']), 'json'),
        pmv: v.optional(v.optional(v.string(), '1.0')),
      }),
    )
    .output(PurchaseInvoiceUblSchema),
  getPurchaseInvoicesGuidPackagingPackageVersion: oc
    .route({
      method: 'GET',
      path: '/purchase_invoices/{guid}/{packaging}/{package_version}',
      tags: ['PurchaseInvoices'],
      summary:
        'Get Purchase invoice data as JSON with a Base64-encoded UBL string in the specified version',
      description: 'Get a specific PurchaseInvoice in UBL format',
      successDescription: 'Success',
    })
    .input(
      v.object({
        guid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        packaging: v.optional(v.literal('ubl'), 'ubl'),
        package_version: v.optional(
          v.picklist(['si11', 'si12', 'si20', 'aunz', 'sg', 'jp', 'en16931', 'original']),
          'si11',
        ),
      }),
    )
    .output(PurchaseInvoiceUblSchema),
  postReceivedDocuments: oc
    .route({
      method: 'POST',
      path: '/received_documents',
      tags: ['ReceivedDocuments'],
      summary: 'Create a new received document',
      description: 'Create a new received document.',
      successDescription: 'Success',
    })
    .input(ReceivedDocumentCreateSchema)
    .output(ReceivedDocumentSchema),
  getReceivedDocumentsGuidFormat: oc
    .route({
      method: 'GET',
      path: '/received_documents/{guid}/{format}',
      tags: ['ReceivedDocuments'],
      summary: 'Get a new ReceivedDocument',
      description: 'EXPERIMENTAL: use only for orders. Get a new ReceivedDocument.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        guid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.string(),
        syntax: v.optional(v.picklist(['json', 'original']), 'json'),
      }),
    )
    .output(ReceivedDocumentSchema),
  getWebhookInstances: oc
    .route({
      method: 'GET',
      path: '/webhook_instances/',
      tags: ['WebhookInstances'],
      summary: 'GET a WebhookInstance',
      description:
        'GET a WebhookInstance from the queue. After processing it successfully, DELETE it and GET the next one. When a 204 is received, the queue is empty and the polling process can sleep for a while.',
      successDescription: 'Success',
    })
    .output(WebhookInstanceSchema),
  deleteWebhookInstancesGuid: oc
    .route({
      method: 'DELETE',
      path: '/webhook_instances/{guid}',
      tags: ['WebhookInstances'],
      summary: 'DELETE a WebhookInstance',
      description: 'DELETE a specific WebhookInstance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        guid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
}
