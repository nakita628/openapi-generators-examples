import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
    .input(type({ guid: type('string.uuid'), evidence_type: type("'sending' | 'clearing'") }))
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
    .input(type({ guid: type('string.uuid') }))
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'advertisements?': type(
          type("'invoice' | 'invoice_response' | 'order' | 'ordering' | 'order_response'").describe(
            'A document type to advertise.',
          ),
        )
          .array()
          .describe(
            'A list of document types to advertise. Use if this LegalEntity needs the ability to receive more than only invoice documents.',
          ),
        'city?': type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The city.'),
        'country?': CountrySchema,
        'county?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('County, if applicable'),
        'line1?': type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 192 || ctx.mustBe('at most 192 characters'))
          .describe('The first address line.'),
        'line2?': type('string')
          .narrow((data, ctx) => [...data].length <= 192 || ctx.mustBe('at most 192 characters'))
          .describe('The second address line, if applicable'),
        'party_name?': type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name of the company.'),
        'public?': type('boolean').describe(
          'Whether or not this LegalEntity is public. Public means it will be listed in the PEPPOL directory at https://directory.peppol.eu/ which is normally what you want. If you have a good reason to not want the LegalEntity listed, provide false. This property is ignored when for country SG, where it is always true.',
        ),
        'rea?': ReaSchema,
        'smart_inbox?': type('string').describe(
          'DEPRECATED. Use the <<_openapi_receiveddocuments_resource>> endpoint. The email address of the Smart Inbox for this LegalEntity.',
        ),
        'tenant_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'The id of the tenant, to be used in case of multi-tenant solutions. This property will included in webhook events.',
          ),
        'third_party_password?': type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'The password to use to authenticate to a system through which to send the document, or to obtain tax authority approval to send it. This field is currently relevant only for India and mandatory when creating an IN LegalEntity.',
          ),
        'third_party_username?': type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'The username to use to authenticate to a system through which to send the document, or to obtain tax authority approval to send it. This field is currently relevant only for India and mandatory when creating an IN LegalEntity.',
          ),
        'zip?': type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe('The zipcode.'),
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
      type({
        legal_entity_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        country: type('string')
          .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
          .describe(
            'The ISO3166 country code to use this identifier for in case of consumerTaxMode.',
          ),
        'county?': type('string')
          .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
          .describe(
            'The county/state inside the country code to use this identifier for in case of consumerTaxMode. Leave empty to create an additional tax identifier for the entire country. For India, use the two last characters of ISO 3166-2:IN (https://en.wikipedia.org/wiki/States_and_union_territories_of_India).',
          ),
        identifier: type('string').describe('The identifier.'),
        scheme: type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The scheme of the identifier.'),
        superscheme: type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The superscheme of the identifier. Should always be "iso6523-actorid-upis".'),
        'third_party_password?': type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'The password to use to authenticate to a system through which to send the document, or to obtain tax authority approval to send it. This field is currently relevant only for India and mandatory when creating an IN tax identifier.',
          ),
        'third_party_username?': type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'The username to use to authenticate to a system through which to send the document, or to obtain tax authority approval to send it. This field is currently relevant only for India and mandatory when creating an IN tax identifier.',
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
      type({
        legal_entity_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        legal_entity_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        legal_entity_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        identifier: type('string').describe('The identifier.'),
        'third_party_password?': type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'The password to use to authenticate to a system through which to send the document, or to obtain tax authority approval to send it. This field is currently relevant only for India and mandatory when creating an IN tax identifier.',
          ),
        'third_party_username?': type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'The username to use to authenticate to a system through which to send the document, or to obtain tax authority approval to send it. This field is currently relevant only for India and mandatory when creating an IN tax identifier.',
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
      type({
        legal_entity_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'email?': type('string')
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The email address to send the received document to'),
        'package_version?': type("'peppol_bis_v3' | 'aunz' | 'sg'").describe(
          'The version of the package.',
        ),
        'packaging?': type("'ubl'").describe('How to package the purchase invoice.'),
        'sender_email_identity_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The id of the SenderEmailIdentity. If not provided, the Storecove default sender will be used',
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
      type({
        legal_entity_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        legal_entity_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        legal_entity_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'email?': type('string')
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The email address to send the received document to'),
        'package_version?': type("'peppol_bis_v3' | 'aunz' | 'sg'").describe(
          'The version of the package.',
        ),
        'packaging?': type("'ubl'").describe('How to package the purchase invoice.'),
        'sender_email_identity_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The id of the SenderEmailIdentity. If not provided, the Storecove default sender will be used',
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
      type({
        legal_entity_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'corppass?': CorpPassCreateSchema,
        identifier: type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The identifier.'),
        scheme: type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The scheme of the identifier. See <<_receiver_identifiers_list>> for a list.'),
        superscheme: type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The superscheme of the identifier. Should always be "iso6523-actorid-upis".'),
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
      type({
        legal_entity_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        superscheme: type('string'),
        scheme: type('string'),
        identifier: type('string'),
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
      type({
        legal_entity_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'document?': type('string').describe('The Base64 encoded document.'),
        'parseStrategy?': type("'rfc822'").describe('The attachment content type (mime type).'),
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
    .input(type({ guid: type('string.uuid'), 'pmv?': type('string') }))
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
      type({
        guid: type('string.uuid'),
        packaging: type("'json' | 'ubl' | 'original'"),
        'pmv?': type('string'),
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
      type({
        guid: type('string.uuid'),
        packaging: type("'ubl'"),
        package_version: type(
          "'si11' | 'si12' | 'si20' | 'aunz' | 'sg' | 'jp' | 'en16931' | 'original'",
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
      type({
        guid: type('string.uuid'),
        format: type('string'),
        syntax: type("'json' | 'original'"),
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
    .input(type({ guid: type('string.uuid') })),
}
