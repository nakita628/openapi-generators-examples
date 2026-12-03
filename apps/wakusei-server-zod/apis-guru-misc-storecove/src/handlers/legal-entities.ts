import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AdditionalTaxIdentifierSchema,
  AdministrationSchema,
  CorpPassCreateSchema,
  CountrySchema,
  LegalEntityCreateSchema,
  LegalEntitySchema,
  PeppolIdentifierSchema,
  ReaSchema,
  ReceivedDocumentSchema,
} from '../components'

export const postLegalEntities = os
  .route({
    method: 'POST',
    path: '/legal_entities',
    tags: ['LegalEntities'],
    summary: 'Create a new LegalEntity',
    description: 'Create a new LegalEntity.',
    successDescription: 'Success',
  })
  .input(LegalEntityCreateSchema)
  .output(LegalEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLegalEntitiesId = os
  .route({
    method: 'GET',
    path: '/legal_entities/{id}',
    tags: ['LegalEntities'],
    summary: 'Get LegalEntity',
    description: 'Get a specific LegalEntity.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(LegalEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLegalEntitiesId = os
  .route({
    method: 'DELETE',
    path: '/legal_entities/{id}',
    tags: ['LegalEntities'],
    summary: 'Delete LegalEntity',
    description: 'Delete a specific LegalEntity.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchLegalEntitiesId = os
  .route({
    method: 'PATCH',
    path: '/legal_entities/{id}',
    tags: ['LegalEntities'],
    summary: 'Update LegalEntity',
    description: 'Update a specific LegalEntity.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      advertisements: z
        .array(
          z
            .enum(['invoice', 'invoice_response', 'order', 'ordering', 'order_response'])
            .meta({ description: 'A document type to advertise.' }),
        )
        .default(['invoice'])
        .meta({
          description:
            'A list of document types to advertise. Use if this LegalEntity needs the ability to receive more than only invoice documents.',
        })
        .exactOptional(),
      city: z.string().min(2).max(64).meta({ description: 'The city.' }).exactOptional(),
      country: CountrySchema.exactOptional(),
      county: z.string().max(64).meta({ description: 'County, if applicable' }).exactOptional(),
      line1: z
        .string()
        .min(2)
        .max(192)
        .meta({ description: 'The first address line.' })
        .exactOptional(),
      line2: z
        .string()
        .max(192)
        .meta({ description: 'The second address line, if applicable' })
        .exactOptional(),
      party_name: z
        .string()
        .min(2)
        .max(64)
        .meta({ description: 'The name of the company.' })
        .exactOptional(),
      public: z
        .boolean()
        .default(true)
        .meta({
          description:
            'Whether or not this LegalEntity is public. Public means it will be listed in the PEPPOL directory at https://directory.peppol.eu/ which is normally what you want. If you have a good reason to not want the LegalEntity listed, provide false. This property is ignored when for country SG, where it is always true.',
        })
        .exactOptional(),
      rea: ReaSchema.exactOptional(),
      smart_inbox: z
        .string()
        .meta({
          description:
            'DEPRECATED. Use the <<_openapi_receiveddocuments_resource>> endpoint. The email address of the Smart Inbox for this LegalEntity.',
        })
        .exactOptional(),
      tenant_id: z
        .string()
        .max(64)
        .meta({
          description:
            'The id of the tenant, to be used in case of multi-tenant solutions. This property will included in webhook events.',
        })
        .exactOptional(),
      third_party_password: z
        .string()
        .min(2)
        .max(64)
        .meta({
          description:
            'The password to use to authenticate to a system through which to send the document, or to obtain tax authority approval to send it. This field is currently relevant only for India and mandatory when creating an IN LegalEntity.',
        })
        .exactOptional(),
      third_party_username: z
        .string()
        .min(2)
        .max(64)
        .meta({
          description:
            'The username to use to authenticate to a system through which to send the document, or to obtain tax authority approval to send it. This field is currently relevant only for India and mandatory when creating an IN LegalEntity.',
        })
        .exactOptional(),
      zip: z.string().min(2).max(32).meta({ description: 'The zipcode.' }).exactOptional(),
    }),
  )
  .output(LegalEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLegalEntitiesLegalEntityIdAdditionalTaxIdentifiers = os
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
    z.object({
      legal_entity_id: z.coerce.bigint().pipe(z.int64()),
      country: z
        .string()
        .length(2)
        .meta({
          description:
            'The ISO3166 country code to use this identifier for in case of consumerTaxMode.',
        }),
      county: z
        .string()
        .length(2)
        .meta({
          description:
            'The county/state inside the country code to use this identifier for in case of consumerTaxMode. Leave empty to create an additional tax identifier for the entire country. For India, use the two last characters of ISO 3166-2:IN (https://en.wikipedia.org/wiki/States_and_union_territories_of_India).',
        })
        .exactOptional(),
      identifier: z.string().meta({ description: 'The identifier.' }),
      scheme: z.string().min(2).max(64).meta({ description: 'The scheme of the identifier.' }),
      superscheme: z
        .string()
        .min(2)
        .max(64)
        .meta({
          description:
            'The superscheme of the identifier. Should always be "iso6523-actorid-upis".',
        }),
      third_party_password: z
        .string()
        .min(2)
        .max(64)
        .meta({
          description:
            'The password to use to authenticate to a system through which to send the document, or to obtain tax authority approval to send it. This field is currently relevant only for India and mandatory when creating an IN tax identifier.',
        })
        .exactOptional(),
      third_party_username: z
        .string()
        .min(2)
        .max(64)
        .meta({
          description:
            'The username to use to authenticate to a system through which to send the document, or to obtain tax authority approval to send it. This field is currently relevant only for India and mandatory when creating an IN tax identifier.',
        })
        .exactOptional(),
    }),
  )
  .output(AdditionalTaxIdentifierSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersId = os
  .route({
    method: 'GET',
    path: '/legal_entities/{legal_entity_id}/additional_tax_identifiers/{id}',
    tags: ['AdditionalTaxIdentifiers'],
    summary: 'Get AdditionalTaxIdentifier',
    description: 'Get an AdditionalTaxIdentifier',
    successDescription: 'Success',
  })
  .input(
    z.object({
      legal_entity_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .output(AdditionalTaxIdentifierSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersId = os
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
    z.object({
      legal_entity_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersId = os
  .route({
    method: 'PATCH',
    path: '/legal_entities/{legal_entity_id}/additional_tax_identifiers/{id}',
    tags: ['AdditionalTaxIdentifiers'],
    summary: 'Update AdditionalTaxIdentifier',
    description: 'Update an AdditionalTaxIdentifier',
    successDescription: 'Success',
  })
  .input(
    z.object({
      legal_entity_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      identifier: z.string().meta({ description: 'The identifier.' }),
      third_party_password: z
        .string()
        .min(2)
        .max(64)
        .meta({
          description:
            'The password to use to authenticate to a system through which to send the document, or to obtain tax authority approval to send it. This field is currently relevant only for India and mandatory when creating an IN tax identifier.',
        })
        .exactOptional(),
      third_party_username: z
        .string()
        .min(2)
        .max(64)
        .meta({
          description:
            'The username to use to authenticate to a system through which to send the document, or to obtain tax authority approval to send it. This field is currently relevant only for India and mandatory when creating an IN tax identifier.',
        })
        .exactOptional(),
    }),
  )
  .output(AdditionalTaxIdentifierSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLegalEntitiesLegalEntityIdAdministrations = os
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
    z.object({
      legal_entity_id: z.coerce.bigint().pipe(z.int64()),
      email: z
        .string()
        .min(5)
        .max(128)
        .meta({ description: 'The email address to send the received document to' })
        .exactOptional(),
      package_version: z
        .enum(['peppol_bis_v3', 'aunz', 'sg'])
        .default('peppol_bis_v3')
        .meta({ description: 'The version of the package.' })
        .exactOptional(),
      packaging: z
        .literal('ubl')
        .default('ubl')
        .meta({ description: 'How to package the purchase invoice.' })
        .exactOptional(),
      sender_email_identity_id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The id of the SenderEmailIdentity. If not provided, the Storecove default sender will be used',
        })
        .exactOptional(),
    }),
  )
  .output(AdministrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLegalEntitiesLegalEntityIdAdministrationsId = os
  .route({
    method: 'GET',
    path: '/legal_entities/{legal_entity_id}/administrations/{id}',
    tags: ['Administrations'],
    summary: 'Get Administration',
    description: 'Deprecated. Get an Administration',
    successDescription: 'Success',
  })
  .input(
    z.object({
      legal_entity_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .output(AdministrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLegalEntitiesLegalEntityIdAdministrationsId = os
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
    z.object({
      legal_entity_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchLegalEntitiesLegalEntityIdAdministrationsId = os
  .route({
    method: 'PATCH',
    path: '/legal_entities/{legal_entity_id}/administrations/{id}',
    tags: ['Administrations'],
    summary: 'Update Administration',
    description: 'Deprecated. Update an Administration',
    successDescription: 'Success',
  })
  .input(
    z.object({
      legal_entity_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      email: z
        .string()
        .min(5)
        .max(128)
        .meta({ description: 'The email address to send the received document to' })
        .exactOptional(),
      package_version: z
        .enum(['peppol_bis_v3', 'aunz', 'sg'])
        .meta({ description: 'The version of the package.' })
        .exactOptional(),
      packaging: z
        .literal('ubl')
        .meta({ description: 'How to package the purchase invoice.' })
        .exactOptional(),
      sender_email_identity_id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The id of the SenderEmailIdentity. If not provided, the Storecove default sender will be used',
        })
        .exactOptional(),
    }),
  )
  .output(AdministrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLegalEntitiesLegalEntityIdPeppolIdentifiers = os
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
    z.object({
      legal_entity_id: z.coerce.bigint().pipe(z.int64()),
      corppass: CorpPassCreateSchema.exactOptional(),
      identifier: z.string().min(2).max(64).meta({ description: 'The identifier.' }),
      scheme: z
        .string()
        .min(2)
        .max(64)
        .meta({
          description:
            'The scheme of the identifier. See <<_receiver_identifiers_list>> for a list.',
        }),
      superscheme: z
        .string()
        .min(2)
        .max(64)
        .meta({
          description:
            'The superscheme of the identifier. Should always be "iso6523-actorid-upis".',
        }),
    }),
  )
  .output(PeppolIdentifierSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLegalEntitiesLegalEntityIdPeppolIdentifiersSuperschemeSchemeIdentifier = os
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
    z.object({
      legal_entity_id: z.coerce.bigint().pipe(z.int64()),
      superscheme: z.string(),
      scheme: z.string(),
      identifier: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLegalEntitiesLegalEntityIdReceivedDocuments = os
  .route({
    method: 'POST',
    path: '/legal_entities/{legal_entity_id}/received_documents',
    tags: ['ReceivedDocuments'],
    summary: 'Receive a new Document',
    description: 'DEPRECATED - use new path /received_documents. Receive a new Document.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      legal_entity_id: z.coerce.bigint().pipe(z.int64()),
      document: z.string().meta({ description: 'The Base64 encoded document.' }).exactOptional(),
      parseStrategy: z
        .literal('rfc822')
        .meta({ description: 'The attachment content type (mime type).' })
        .exactOptional(),
    }),
  )
  .output(ReceivedDocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
