import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DocumentRequestSchema,
  DocumentResponseSchema,
  GetversionSchema,
  ListversionSchema,
  PropertiesSchema,
  UsingFieldsAllSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiDataentitiesAddressDocuments: t.procedure
    .input(
      z.object({
        _schema: z
          .string()
          .meta({ examples: ['schema'] })
          .exactOptional(),
        addressName: z
          .string()
          .nullable()
          .meta({ description: 'Address name.', examples: ['My house'] })
          .exactOptional(),
        addressType: z
          .string()
          .nullable()
          .meta({
            description: 'Type of address. For example, `Residential` or `Pickup`, among others.',
            examples: ['residential'],
          })
          .exactOptional(),
        city: z
          .string()
          .nullable()
          .meta({ description: 'City of the shipping address.', examples: ['Rio de Janeiro'] })
          .exactOptional(),
        complement: z
          .string()
          .nullable()
          .meta({
            description: 'Complement to the shipping address in case it applies.',
            examples: ['3rd floor'],
          })
          .exactOptional(),
        country: z
          .string()
          .nullable()
          .meta({
            description: 'Three letter ISO code of the country of the shipping address.',
            examples: ['BRA'],
          })
          .exactOptional(),
        neighborhood: z
          .string()
          .nullable()
          .meta({ description: 'Neighborhood of the address.', examples: ['Botafogo'] })
          .exactOptional(),
        number: z
          .string()
          .nullable()
          .meta({
            description: 'Number of the building, house or apartment in the shipping address.',
            examples: ['300'],
          })
          .exactOptional(),
        postalCode: z
          .string()
          .nullable()
          .meta({ description: 'Postal Code.', examples: ['12345-000'] })
          .exactOptional(),
        receiverName: z
          .string()
          .nullable()
          .meta({
            description: 'Name of the person who is going to receive the order.',
            examples: ['Clark Kent.'],
          })
          .exactOptional(),
        reference: z
          .string()
          .nullable()
          .meta({
            description:
              'Complement that might help locate the shipping address more precisely in case of delivery.',
            examples: ['Grey building'],
          })
          .exactOptional(),
        state: z
          .string()
          .nullable()
          .meta({ description: 'State of the shipping address.', examples: ['Rio de Janeiro'] })
          .exactOptional(),
        street: z
          .string()
          .nullable()
          .meta({ description: 'Street of the address.', examples: ['Praia de Botafogo'] })
          .exactOptional(),
        userId: z
          .string()
          .nullable()
          .meta({
            description: 'ID of the customer to whom the address belongs.',
            examples: ['7e03m794-a33a-11e9-84rt6-0adfa64s5a8e'],
          })
          .exactOptional(),
      }),
    )
    .output(DocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDataentitiesAddressDocumentsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
      }),
    )
    .output(DocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiDataentitiesAddressDocumentsId: t.procedure
    .input(
      z.object({
        _schema: z
          .string()
          .meta({ examples: ['schema'] })
          .exactOptional(),
        id: z.string().meta({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
        addressName: z
          .string()
          .nullable()
          .meta({ description: 'Address name.', examples: ['My house'] })
          .exactOptional(),
        addressType: z
          .string()
          .nullable()
          .meta({
            description: 'Type of address. For example, `Residential` or `Pickup`, among others.',
            examples: ['residential'],
          })
          .exactOptional(),
        city: z
          .string()
          .nullable()
          .meta({ description: 'City of the shipping address.', examples: ['Rio de Janeiro'] })
          .exactOptional(),
        complement: z
          .string()
          .nullable()
          .meta({
            description: 'Complement to the shipping address in case it applies.',
            examples: ['3rd floor'],
          })
          .exactOptional(),
        country: z
          .string()
          .nullable()
          .meta({
            description: 'Three letter ISO code of the country of the shipping address.',
            examples: ['BRA'],
          })
          .exactOptional(),
        neighborhood: z
          .string()
          .nullable()
          .meta({ description: 'Neighborhood of the address.', examples: ['Botafogo'] })
          .exactOptional(),
        number: z
          .string()
          .nullable()
          .meta({
            description: 'Number of the building, house or apartment in the shipping address.',
            examples: ['300'],
          })
          .exactOptional(),
        postalCode: z
          .string()
          .nullable()
          .meta({ description: 'Postal Code.', examples: ['12345-000'] })
          .exactOptional(),
        receiverName: z
          .string()
          .nullable()
          .meta({
            description: 'Name of the person who is going to receive the order.',
            examples: ['Clark Kent.'],
          })
          .exactOptional(),
        reference: z
          .string()
          .nullable()
          .meta({
            description:
              'Complement that might help locate the shipping address more precisely in case of delivery.',
            examples: ['Grey building'],
          })
          .exactOptional(),
        state: z
          .string()
          .nullable()
          .meta({ description: 'State of the shipping address.', examples: ['Rio de Janeiro'] })
          .exactOptional(),
        street: z
          .string()
          .nullable()
          .meta({ description: 'Street of the address.', examples: ['Praia de Botafogo'] })
          .exactOptional(),
        userId: z
          .string()
          .nullable()
          .meta({
            description: 'ID of the customer to whom the address belongs.',
            examples: ['7e03m794-a33a-11e9-84rt6-0adfa64s5a8e'],
          })
          .exactOptional(),
      }),
    )
    .output(DocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDataentitiesClientDocuments: t.procedure
    .input(
      z.object({
        _schema: z
          .string()
          .meta({ examples: ['schema'] })
          .exactOptional(),
        document: z
          .string()
          .nullable()
          .meta({ description: 'Client document.', examples: ['12345678900'] })
          .exactOptional(),
        documentType: z
          .string()
          .nullable()
          .meta({ description: 'Client document type.', examples: ['CPF'] })
          .exactOptional(),
        email: z
          .string()
          .nullable()
          .meta({ description: 'Client email address.', examples: ['clark.kent@examplemail.com'] })
          .exactOptional(),
        firstName: z
          .string()
          .nullable()
          .meta({ description: 'Client first name.', examples: ['Clark'] })
          .exactOptional(),
        isCorporate: z
          .boolean()
          .nullable()
          .meta({ description: 'Indicates whether client is corporate.', examples: [false] })
          .exactOptional(),
        isNewsletterOptIn: z
          .boolean()
          .nullable()
          .meta({
            description: 'Indicates whether client otped to receive the store newsletter.',
            examples: [false],
          })
          .exactOptional(),
        lastName: z
          .string()
          .nullable()
          .meta({ description: 'Client last name.', examples: ['Kent'] })
          .exactOptional(),
        localeDefault: z
          .string()
          .nullable()
          .meta({
            description: 'Default locale, used to set store language and currency, for example.',
            examples: ['en-US'],
          })
          .exactOptional(),
        phone: z
          .string()
          .nullable()
          .meta({ description: 'Client telephone number.', examples: ['+12025550195'] })
          .exactOptional(),
      }),
    )
    .output(DocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDataentitiesClientDocumentsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
      }),
    )
    .output(DocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiDataentitiesClientDocumentsId: t.procedure
    .input(
      z.object({
        _schema: z
          .string()
          .meta({ examples: ['schema'] })
          .exactOptional(),
        id: z.string().meta({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
        document: z
          .string()
          .nullable()
          .meta({ description: 'Client document.', examples: ['12345678900'] })
          .exactOptional(),
        documentType: z
          .string()
          .nullable()
          .meta({ description: 'Client document type.', examples: ['CPF'] })
          .exactOptional(),
        email: z
          .string()
          .nullable()
          .meta({ description: 'Client email address.', examples: ['clark.kent@examplemail.com'] })
          .exactOptional(),
        firstName: z
          .string()
          .nullable()
          .meta({ description: 'Client first name.', examples: ['Clark'] })
          .exactOptional(),
        isCorporate: z
          .boolean()
          .nullable()
          .meta({ description: 'Indicates whether client is corporate.', examples: [false] })
          .exactOptional(),
        isNewsletterOptIn: z
          .boolean()
          .nullable()
          .meta({
            description: 'Indicates whether client otped to receive the store newsletter.',
            examples: [false],
          })
          .exactOptional(),
        lastName: z
          .string()
          .nullable()
          .meta({ description: 'Client last name.', examples: ['Kent'] })
          .exactOptional(),
        localeDefault: z
          .string()
          .nullable()
          .meta({
            description: 'Default locale, used to set store language and currency, for example.',
            examples: ['en-US'],
          })
          .exactOptional(),
        phone: z
          .string()
          .nullable()
          .meta({ description: 'Client telephone number.', examples: ['+12025550195'] })
          .exactOptional(),
      }),
    )
    .output(DocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDataentitiesDataEntityNameDocuments: t.procedure
    .input(
      z.object({
        dataEntityName: z.string().meta({ examples: ['Client'] }),
        _schema: z
          .string()
          .meta({ examples: ['schema'] })
          .exactOptional(),
        body: DocumentRequestSchema,
      }),
    )
    .output(DocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiDataentitiesDataEntityNameDocuments: t.procedure
    .input(
      z.object({
        dataEntityName: z.string().meta({ examples: ['Client'] }),
        _schema: z
          .string()
          .meta({ examples: ['schema'] })
          .exactOptional(),
        body: DocumentRequestSchema,
      }),
    )
    .output(DocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesDataEntityNameDocumentsId: t.procedure
    .input(
      z.object({
        dataEntityName: z.string().meta({ examples: ['Client'] }),
        id: z.string().meta({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
      }),
    )
    .output(UsingFieldsAllSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataentitiesDataEntityNameDocumentsId: t.procedure
    .input(
      z.object({
        dataEntityName: z.string().meta({ examples: ['Client'] }),
        _where: z
          .string()
          .meta({ examples: ['firstName is not null.'] })
          .exactOptional(),
        _schema: z
          .string()
          .meta({ examples: ['schema'] })
          .exactOptional(),
        id: z.string().meta({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
        body: DocumentRequestSchema,
      }),
    )
    .output(DocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDataentitiesDataEntityNameDocumentsId: t.procedure
    .input(
      z.object({
        dataEntityName: z.string().meta({ examples: ['Client'] }),
        id: z.string().meta({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiDataentitiesDataEntityNameDocumentsId: t.procedure
    .input(
      z.object({
        dataEntityName: z.string().meta({ examples: ['Client'] }),
        _where: z
          .string()
          .meta({ examples: ['firstName is not null.'] })
          .exactOptional(),
        _schema: z
          .string()
          .meta({ examples: ['schema'] })
          .exactOptional(),
        id: z.string().meta({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
        body: DocumentRequestSchema,
      }),
    )
    .output(DocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDataentitiesDataEntityNameDocumentsIdClusters: t.procedure
    .input(
      z.object({
        dataEntityName: z.string().meta({ examples: ['Client'] }),
        id: z.string().meta({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
        body: z
          .string()
          .default(
            '[\n    {\n        "name": "male",        \n        "rule": "gender=male"\n    },\n    {\n        "name": "complex",\n        "rule": "((gender=male AND percent=0.35) AND any is null) AND (name=*go*)"\n    },    \n    {\n        "name": "complex2",\n        "rule": "((gender=male AND percent=0.35) AND any is not null) OR (name=*go*)"\n    },\n    {\n        "name": "createdIn",\n        "rule": "createdIn between 2015-10-28 AND 2015-10-30"\n    }\n]',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesDataEntityNameDocumentsIdVersions: t.procedure
    .input(
      z.object({
        dataEntityName: z.string().meta({ examples: ['Client'] }),
        id: z.string().meta({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
        load: z.boolean().default(true).exactOptional(),
        fields: z.string().default('id,dataEntityId,isNewsletterOptIn,createdBy').exactOptional(),
      }),
    )
    .output(z.array(ListversionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesDataEntityNameDocumentsIdVersionsVersionId: t.procedure
    .input(
      z.object({
        dataEntityName: z.string().meta({ examples: ['Client'] }),
        id: z.string().meta({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
        versionId: z.string().default('123456789abc'),
      }),
    )
    .output(GetversionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataentitiesDataEntityNameDocumentsIdVersionsVersionId: t.procedure
    .input(
      z.object({
        dataEntityName: z.string().meta({ examples: ['Client'] }),
        id: z.string().meta({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
        versionId: z.string().default('{{versionId}}'),
      }),
    )
    .output(DocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesDataEntityNameIndices: t.procedure
    .input(z.object({ dataEntityName: z.string().meta({ examples: ['Client'] }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataentitiesDataEntityNameIndices: t.procedure
    .input(
      z.object({
        dataEntityName: z.string().meta({ examples: ['Client'] }),
        fields: z.string().meta({ description: 'Comma-separted fields of the index' }),
        multiple: z
          .boolean()
          .meta({
            description:
              'Determines whether the values need to be unique. If false, values must be unique.',
          }),
        name: z.string().meta({ description: 'Name to identify the index' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesDataEntityNameIndicesIndexName: t.procedure
    .input(
      z.object({
        dataEntityName: z.string().meta({ examples: ['Client'] }),
        index_name: z.string().meta({ examples: ['{{index_name}}'] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDataentitiesDataEntityNameIndicesIndexName: t.procedure
    .input(
      z.object({
        dataEntityName: z.string().meta({ examples: ['Client'] }),
        index_name: z.string().meta({ examples: ['{{index_name}}'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesDataEntityNameSchemas: t.procedure
    .input(z.object({ dataEntityName: z.string().meta({ examples: ['Client'] }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesDataEntityNameSchemasSchemaName: t.procedure
    .input(
      z.object({
        dataEntityName: z.string().meta({ examples: ['Client'] }),
        schemaName: z.string().meta({ examples: ['{{schema}}'] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataentitiesDataEntityNameSchemasSchemaName: t.procedure
    .input(
      z.object({
        dataEntityName: z.string().meta({ examples: ['Client'] }),
        schemaName: z.string().meta({ examples: ['{{schema}}'] }),
        properties: PropertiesSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDataentitiesDataEntityNameSchemasSchemaName: t.procedure
    .input(
      z.object({
        dataEntityName: z.string().meta({ examples: ['Client'] }),
        schemaName: z.string().meta({ examples: ['{{schema}}'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesDataEntityNameScroll: t.procedure
    .input(
      z.object({
        dataEntityName: z.string().meta({ examples: ['Client'] }),
        _token: z.string().default('{tokenValueExample}').exactOptional(),
        _fields: z.string().default('email,firstName,document').exactOptional(),
        _where: z
          .string()
          .meta({ examples: ['firstName is not null.'] })
          .exactOptional(),
        _schema: z
          .string()
          .meta({ examples: ['schema'] })
          .exactOptional(),
        _keyword: z
          .string()
          .meta({ examples: ['String to search'] })
          .exactOptional(),
        _sort: z.string().default('firstName ASC').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesDataEntityNameSearch: t.procedure
    .input(
      z.object({
        dataEntityName: z.string().meta({ examples: ['Client'] }),
        _fields: z.string().default('email,firstName,document').exactOptional(),
        _where: z
          .string()
          .meta({ examples: ['firstName is not null.'] })
          .exactOptional(),
        _schema: z
          .string()
          .meta({ examples: ['schema'] })
          .exactOptional(),
        _keyword: z
          .string()
          .meta({ examples: ['String to search'] })
          .exactOptional(),
        _sort: z.string().default('firstName ASC').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
