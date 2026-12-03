import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _schema: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['schema'] })),
          addressName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Address name.',
              jsonSchemaExamples: ['My house'],
            }),
          ),
          addressType: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Type of address. For example, `Residential` or `Pickup`, among others.',
              jsonSchemaExamples: ['residential'],
            }),
          ),
          city: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'City of the shipping address.',
              jsonSchemaExamples: ['Rio de Janeiro'],
            }),
          ),
          complement: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Complement to the shipping address in case it applies.',
              jsonSchemaExamples: ['3rd floor'],
            }),
          ),
          country: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Three letter ISO code of the country of the shipping address.',
              jsonSchemaExamples: ['BRA'],
            }),
          ),
          neighborhood: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Neighborhood of the address.',
              jsonSchemaExamples: ['Botafogo'],
            }),
          ),
          number: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Number of the building, house or apartment in the shipping address.',
              jsonSchemaExamples: ['300'],
            }),
          ),
          postalCode: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Postal Code.',
              jsonSchemaExamples: ['12345-000'],
            }),
          ),
          receiverName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Name of the person who is going to receive the order.',
              jsonSchemaExamples: ['Clark Kent.'],
            }),
          ),
          reference: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Complement that might help locate the shipping address more precisely in case of delivery.',
              jsonSchemaExamples: ['Grey building'],
            }),
          ),
          state: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'State of the shipping address.',
              jsonSchemaExamples: ['Rio de Janeiro'],
            }),
          ),
          street: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Street of the address.',
              jsonSchemaExamples: ['Praia de Botafogo'],
            }),
          ),
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'ID of the customer to whom the address belongs.',
              jsonSchemaExamples: ['7e03m794-a33a-11e9-84rt6-0adfa64s5a8e'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDataentitiesAddressDocumentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            jsonSchemaExamples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiDataentitiesAddressDocumentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _schema: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['schema'] })),
          id: Schema.String.annotate({
            jsonSchemaExamples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'],
          }),
          addressName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Address name.',
              jsonSchemaExamples: ['My house'],
            }),
          ),
          addressType: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Type of address. For example, `Residential` or `Pickup`, among others.',
              jsonSchemaExamples: ['residential'],
            }),
          ),
          city: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'City of the shipping address.',
              jsonSchemaExamples: ['Rio de Janeiro'],
            }),
          ),
          complement: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Complement to the shipping address in case it applies.',
              jsonSchemaExamples: ['3rd floor'],
            }),
          ),
          country: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Three letter ISO code of the country of the shipping address.',
              jsonSchemaExamples: ['BRA'],
            }),
          ),
          neighborhood: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Neighborhood of the address.',
              jsonSchemaExamples: ['Botafogo'],
            }),
          ),
          number: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Number of the building, house or apartment in the shipping address.',
              jsonSchemaExamples: ['300'],
            }),
          ),
          postalCode: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Postal Code.',
              jsonSchemaExamples: ['12345-000'],
            }),
          ),
          receiverName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Name of the person who is going to receive the order.',
              jsonSchemaExamples: ['Clark Kent.'],
            }),
          ),
          reference: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Complement that might help locate the shipping address more precisely in case of delivery.',
              jsonSchemaExamples: ['Grey building'],
            }),
          ),
          state: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'State of the shipping address.',
              jsonSchemaExamples: ['Rio de Janeiro'],
            }),
          ),
          street: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Street of the address.',
              jsonSchemaExamples: ['Praia de Botafogo'],
            }),
          ),
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'ID of the customer to whom the address belongs.',
              jsonSchemaExamples: ['7e03m794-a33a-11e9-84rt6-0adfa64s5a8e'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDataentitiesClientDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _schema: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['schema'] })),
          document: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Client document.',
              jsonSchemaExamples: ['12345678900'],
            }),
          ),
          documentType: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Client document type.',
              jsonSchemaExamples: ['CPF'],
            }),
          ),
          email: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Client email address.',
              jsonSchemaExamples: ['clark.kent@examplemail.com'],
            }),
          ),
          firstName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Client first name.',
              jsonSchemaExamples: ['Clark'],
            }),
          ),
          isCorporate: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Indicates whether client is corporate.',
              jsonSchemaExamples: [false],
            }),
          ),
          isNewsletterOptIn: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Indicates whether client otped to receive the store newsletter.',
              jsonSchemaExamples: [false],
            }),
          ),
          lastName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Client last name.',
              jsonSchemaExamples: ['Kent'],
            }),
          ),
          localeDefault: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Default locale, used to set store language and currency, for example.',
              jsonSchemaExamples: ['en-US'],
            }),
          ),
          phone: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Client telephone number.',
              jsonSchemaExamples: ['+12025550195'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDataentitiesClientDocumentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            jsonSchemaExamples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiDataentitiesClientDocumentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _schema: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['schema'] })),
          id: Schema.String.annotate({
            jsonSchemaExamples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'],
          }),
          document: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Client document.',
              jsonSchemaExamples: ['12345678900'],
            }),
          ),
          documentType: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Client document type.',
              jsonSchemaExamples: ['CPF'],
            }),
          ),
          email: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Client email address.',
              jsonSchemaExamples: ['clark.kent@examplemail.com'],
            }),
          ),
          firstName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Client first name.',
              jsonSchemaExamples: ['Clark'],
            }),
          ),
          isCorporate: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Indicates whether client is corporate.',
              jsonSchemaExamples: [false],
            }),
          ),
          isNewsletterOptIn: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Indicates whether client otped to receive the store newsletter.',
              jsonSchemaExamples: [false],
            }),
          ),
          lastName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Client last name.',
              jsonSchemaExamples: ['Kent'],
            }),
          ),
          localeDefault: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Default locale, used to set store language and currency, for example.',
              jsonSchemaExamples: ['en-US'],
            }),
          ),
          phone: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Client telephone number.',
              jsonSchemaExamples: ['+12025550195'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDataentitiesDataEntityNameDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          _schema: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['schema'] })),
          body: DocumentRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiDataentitiesDataEntityNameDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          _schema: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['schema'] })),
          body: DocumentRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesDataEntityNameDocumentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          id: Schema.String.annotate({
            jsonSchemaExamples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsingFieldsAllSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataentitiesDataEntityNameDocumentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          _where: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['firstName is not null.'] }),
          ),
          _schema: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['schema'] })),
          id: Schema.String.annotate({
            jsonSchemaExamples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'],
          }),
          body: DocumentRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDataentitiesDataEntityNameDocumentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          id: Schema.String.annotate({
            jsonSchemaExamples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiDataentitiesDataEntityNameDocumentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          _where: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['firstName is not null.'] }),
          ),
          _schema: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['schema'] })),
          id: Schema.String.annotate({
            jsonSchemaExamples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'],
          }),
          body: DocumentRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDataentitiesDataEntityNameDocumentsIdClusters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          id: Schema.String.annotate({
            jsonSchemaExamples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'],
          }),
          body: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed(
                '[\n    {\n        "name": "male",        \n        "rule": "gender=male"\n    },\n    {\n        "name": "complex",\n        "rule": "((gender=male AND percent=0.35) AND any is null) AND (name=*go*)"\n    },    \n    {\n        "name": "complex2",\n        "rule": "((gender=male AND percent=0.35) AND any is not null) OR (name=*go*)"\n    },\n    {\n        "name": "createdIn",\n        "rule": "createdIn between 2015-10-28 AND 2015-10-30"\n    }\n]',
              ),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesDataEntityNameDocumentsIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          id: Schema.String.annotate({
            jsonSchemaExamples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'],
          }),
          load: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('id,dataEntityId,isNewsletterOptIn,createdBy'),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ListversionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesDataEntityNameDocumentsIdVersionsVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          id: Schema.String.annotate({
            jsonSchemaExamples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'],
          }),
          versionId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('123456789abc'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetversionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataentitiesDataEntityNameDocumentsIdVersionsVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          id: Schema.String.annotate({
            jsonSchemaExamples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'],
          }),
          versionId: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('{{versionId}}')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesDataEntityNameIndices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataentitiesDataEntityNameIndices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          fields: Schema.String.annotate({ description: 'Comma-separted fields of the index' }),
          multiple: Schema.Boolean.annotate({
            description:
              'Determines whether the values need to be unique. If false, values must be unique.',
          }),
          name: Schema.String.annotate({ description: 'Name to identify the index' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesDataEntityNameIndicesIndexName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          index_name: Schema.String.annotate({ jsonSchemaExamples: ['{{index_name}}'] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDataentitiesDataEntityNameIndicesIndexName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          index_name: Schema.String.annotate({ jsonSchemaExamples: ['{{index_name}}'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesDataEntityNameSchemas: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesDataEntityNameSchemasSchemaName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          schemaName: Schema.String.annotate({ jsonSchemaExamples: ['{{schema}}'] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataentitiesDataEntityNameSchemasSchemaName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          schemaName: Schema.String.annotate({ jsonSchemaExamples: ['{{schema}}'] }),
          properties: PropertiesSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDataentitiesDataEntityNameSchemasSchemaName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          schemaName: Schema.String.annotate({ jsonSchemaExamples: ['{{schema}}'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesDataEntityNameScroll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          _token: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('{tokenValueExample}')),
          ),
          _fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('email,firstName,document')),
          ),
          _where: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['firstName is not null.'] }),
          ),
          _schema: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['schema'] })),
          _keyword: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['String to search'] }),
          ),
          _sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('firstName ASC'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesDataEntityNameSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          _fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('email,firstName,document')),
          ),
          _where: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['firstName is not null.'] }),
          ),
          _schema: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['schema'] })),
          _keyword: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['String to search'] }),
          ),
          _sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('firstName ASC'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
