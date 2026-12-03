import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const legalEntitiesRouter = t.router({
  postLegalEntities: t.procedure
    .input(LegalEntityCreateSchema)
    .output(LegalEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalEntitiesId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(LegalEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLegalEntitiesId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchLegalEntitiesId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLegalEntitiesLegalEntityIdAdditionalTaxIdentifiers: t.procedure
    .input(
      z.object({
        legal_entity_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersId: t.procedure
    .input(
      z.object({
        legal_entity_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(AdditionalTaxIdentifierSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersId: t.procedure
    .input(
      z.object({
        legal_entity_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersId: t.procedure
    .input(
      z.object({
        legal_entity_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLegalEntitiesLegalEntityIdAdministrations: t.procedure
    .input(
      z.object({
        legal_entity_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalEntitiesLegalEntityIdAdministrationsId: t.procedure
    .input(
      z.object({
        legal_entity_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(AdministrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLegalEntitiesLegalEntityIdAdministrationsId: t.procedure
    .input(
      z.object({
        legal_entity_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchLegalEntitiesLegalEntityIdAdministrationsId: t.procedure
    .input(
      z.object({
        legal_entity_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLegalEntitiesLegalEntityIdPeppolIdentifiers: t.procedure
    .input(
      z.object({
        legal_entity_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLegalEntitiesLegalEntityIdPeppolIdentifiersSuperschemeSchemeIdentifier: t.procedure
    .input(
      z.object({
        legal_entity_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        superscheme: z.string(),
        scheme: z.string(),
        identifier: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLegalEntitiesLegalEntityIdReceivedDocuments: t.procedure
    .input(
      z.object({
        legal_entity_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        document: z.string().meta({ description: 'The Base64 encoded document.' }).exactOptional(),
        parseStrategy: z
          .literal('rfc822')
          .meta({ description: 'The attachment content type (mime type).' })
          .exactOptional(),
      }),
    )
    .output(ReceivedDocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
