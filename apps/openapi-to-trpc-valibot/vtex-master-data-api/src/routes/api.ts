import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          _schema: v.pipe(v.string(), v.metadata({ examples: ['schema'] })),
          addressName: v.pipe(
            v.nullable(v.string()),
            v.description('Address name.'),
            v.metadata({ examples: ['My house'] }),
          ),
          addressType: v.pipe(
            v.nullable(v.string()),
            v.description('Type of address. For example, `Residential` or `Pickup`, among others.'),
            v.metadata({ examples: ['residential'] }),
          ),
          city: v.pipe(
            v.nullable(v.string()),
            v.description('City of the shipping address.'),
            v.metadata({ examples: ['Rio de Janeiro'] }),
          ),
          complement: v.pipe(
            v.nullable(v.string()),
            v.description('Complement to the shipping address in case it applies.'),
            v.metadata({ examples: ['3rd floor'] }),
          ),
          country: v.pipe(
            v.nullable(v.string()),
            v.description('Three letter ISO code of the country of the shipping address.'),
            v.metadata({ examples: ['BRA'] }),
          ),
          neighborhood: v.pipe(
            v.nullable(v.string()),
            v.description('Neighborhood of the address.'),
            v.metadata({ examples: ['Botafogo'] }),
          ),
          number: v.pipe(
            v.nullable(v.string()),
            v.description('Number of the building, house or apartment in the shipping address.'),
            v.metadata({ examples: ['300'] }),
          ),
          postalCode: v.pipe(
            v.nullable(v.string()),
            v.description('Postal Code.'),
            v.metadata({ examples: ['12345-000'] }),
          ),
          receiverName: v.pipe(
            v.nullable(v.string()),
            v.description('Name of the person who is going to receive the order.'),
            v.metadata({ examples: ['Clark Kent.'] }),
          ),
          reference: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Complement that might help locate the shipping address more precisely in case of delivery.',
            ),
            v.metadata({ examples: ['Grey building'] }),
          ),
          state: v.pipe(
            v.nullable(v.string()),
            v.description('State of the shipping address.'),
            v.metadata({ examples: ['Rio de Janeiro'] }),
          ),
          street: v.pipe(
            v.nullable(v.string()),
            v.description('Street of the address.'),
            v.metadata({ examples: ['Praia de Botafogo'] }),
          ),
          userId: v.pipe(
            v.nullable(v.string()),
            v.description('ID of the customer to whom the address belongs.'),
            v.metadata({ examples: ['7e03m794-a33a-11e9-84rt6-0adfa64s5a8e'] }),
          ),
        }),
      ),
    )
    .output(DocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDataentitiesAddressDocumentsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.metadata({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
        ),
      }),
    )
    .output(DocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiDataentitiesAddressDocumentsId: t.procedure
    .input(
      v.object({
        _schema: v.optional(v.pipe(v.string(), v.metadata({ examples: ['schema'] }))),
        id: v.pipe(
          v.string(),
          v.metadata({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
        ),
        addressName: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Address name.'),
            v.metadata({ examples: ['My house'] }),
          ),
        ),
        addressType: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Type of address. For example, `Residential` or `Pickup`, among others.'),
            v.metadata({ examples: ['residential'] }),
          ),
        ),
        city: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('City of the shipping address.'),
            v.metadata({ examples: ['Rio de Janeiro'] }),
          ),
        ),
        complement: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Complement to the shipping address in case it applies.'),
            v.metadata({ examples: ['3rd floor'] }),
          ),
        ),
        country: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Three letter ISO code of the country of the shipping address.'),
            v.metadata({ examples: ['BRA'] }),
          ),
        ),
        neighborhood: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Neighborhood of the address.'),
            v.metadata({ examples: ['Botafogo'] }),
          ),
        ),
        number: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Number of the building, house or apartment in the shipping address.'),
            v.metadata({ examples: ['300'] }),
          ),
        ),
        postalCode: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Postal Code.'),
            v.metadata({ examples: ['12345-000'] }),
          ),
        ),
        receiverName: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Name of the person who is going to receive the order.'),
            v.metadata({ examples: ['Clark Kent.'] }),
          ),
        ),
        reference: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Complement that might help locate the shipping address more precisely in case of delivery.',
            ),
            v.metadata({ examples: ['Grey building'] }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('State of the shipping address.'),
            v.metadata({ examples: ['Rio de Janeiro'] }),
          ),
        ),
        street: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Street of the address.'),
            v.metadata({ examples: ['Praia de Botafogo'] }),
          ),
        ),
        userId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('ID of the customer to whom the address belongs.'),
            v.metadata({ examples: ['7e03m794-a33a-11e9-84rt6-0adfa64s5a8e'] }),
          ),
        ),
      }),
    )
    .output(DocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDataentitiesClientDocuments: t.procedure
    .input(
      v.partial(
        v.object({
          _schema: v.pipe(v.string(), v.metadata({ examples: ['schema'] })),
          document: v.pipe(
            v.nullable(v.string()),
            v.description('Client document.'),
            v.metadata({ examples: ['12345678900'] }),
          ),
          documentType: v.pipe(
            v.nullable(v.string()),
            v.description('Client document type.'),
            v.metadata({ examples: ['CPF'] }),
          ),
          email: v.pipe(
            v.nullable(v.string()),
            v.description('Client email address.'),
            v.metadata({ examples: ['clark.kent@examplemail.com'] }),
          ),
          firstName: v.pipe(
            v.nullable(v.string()),
            v.description('Client first name.'),
            v.metadata({ examples: ['Clark'] }),
          ),
          isCorporate: v.pipe(
            v.nullable(v.boolean()),
            v.description('Indicates whether client is corporate.'),
            v.metadata({ examples: [false] }),
          ),
          isNewsletterOptIn: v.pipe(
            v.nullable(v.boolean()),
            v.description('Indicates whether client otped to receive the store newsletter.'),
            v.metadata({ examples: [false] }),
          ),
          lastName: v.pipe(
            v.nullable(v.string()),
            v.description('Client last name.'),
            v.metadata({ examples: ['Kent'] }),
          ),
          localeDefault: v.pipe(
            v.nullable(v.string()),
            v.description('Default locale, used to set store language and currency, for example.'),
            v.metadata({ examples: ['en-US'] }),
          ),
          phone: v.pipe(
            v.nullable(v.string()),
            v.description('Client telephone number.'),
            v.metadata({ examples: ['+12025550195'] }),
          ),
        }),
      ),
    )
    .output(DocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDataentitiesClientDocumentsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.metadata({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
        ),
      }),
    )
    .output(DocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiDataentitiesClientDocumentsId: t.procedure
    .input(
      v.object({
        _schema: v.optional(v.pipe(v.string(), v.metadata({ examples: ['schema'] }))),
        id: v.pipe(
          v.string(),
          v.metadata({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
        ),
        document: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Client document.'),
            v.metadata({ examples: ['12345678900'] }),
          ),
        ),
        documentType: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Client document type.'),
            v.metadata({ examples: ['CPF'] }),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Client email address.'),
            v.metadata({ examples: ['clark.kent@examplemail.com'] }),
          ),
        ),
        firstName: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Client first name.'),
            v.metadata({ examples: ['Clark'] }),
          ),
        ),
        isCorporate: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Indicates whether client is corporate.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        isNewsletterOptIn: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Indicates whether client otped to receive the store newsletter.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        lastName: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Client last name.'),
            v.metadata({ examples: ['Kent'] }),
          ),
        ),
        localeDefault: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Default locale, used to set store language and currency, for example.'),
            v.metadata({ examples: ['en-US'] }),
          ),
        ),
        phone: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Client telephone number.'),
            v.metadata({ examples: ['+12025550195'] }),
          ),
        ),
      }),
    )
    .output(DocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDataentitiesDataEntityNameDocuments: t.procedure
    .input(
      v.object({
        dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
        _schema: v.optional(v.pipe(v.string(), v.metadata({ examples: ['schema'] }))),
        body: DocumentRequestSchema,
      }),
    )
    .output(DocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiDataentitiesDataEntityNameDocuments: t.procedure
    .input(
      v.object({
        dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
        _schema: v.optional(v.pipe(v.string(), v.metadata({ examples: ['schema'] }))),
        body: DocumentRequestSchema,
      }),
    )
    .output(DocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesDataEntityNameDocumentsId: t.procedure
    .input(
      v.object({
        dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
        id: v.pipe(
          v.string(),
          v.metadata({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
        ),
      }),
    )
    .output(UsingFieldsAllSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataentitiesDataEntityNameDocumentsId: t.procedure
    .input(
      v.object({
        dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
        _where: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['firstName is not null.'] })),
        ),
        _schema: v.optional(v.pipe(v.string(), v.metadata({ examples: ['schema'] }))),
        id: v.pipe(
          v.string(),
          v.metadata({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
        ),
        body: DocumentRequestSchema,
      }),
    )
    .output(DocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDataentitiesDataEntityNameDocumentsId: t.procedure
    .input(
      v.object({
        dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
        id: v.pipe(
          v.string(),
          v.metadata({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiDataentitiesDataEntityNameDocumentsId: t.procedure
    .input(
      v.object({
        dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
        _where: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['firstName is not null.'] })),
        ),
        _schema: v.optional(v.pipe(v.string(), v.metadata({ examples: ['schema'] }))),
        id: v.pipe(
          v.string(),
          v.metadata({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
        ),
        body: DocumentRequestSchema,
      }),
    )
    .output(DocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDataentitiesDataEntityNameDocumentsIdClusters: t.procedure
    .input(
      v.object({
        dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
        id: v.pipe(
          v.string(),
          v.metadata({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
        ),
        body: v.optional(
          v.string(),
          '[\n    {\n        "name": "male",        \n        "rule": "gender=male"\n    },\n    {\n        "name": "complex",\n        "rule": "((gender=male AND percent=0.35) AND any is null) AND (name=*go*)"\n    },    \n    {\n        "name": "complex2",\n        "rule": "((gender=male AND percent=0.35) AND any is not null) OR (name=*go*)"\n    },\n    {\n        "name": "createdIn",\n        "rule": "createdIn between 2015-10-28 AND 2015-10-30"\n    }\n]',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesDataEntityNameDocumentsIdVersions: t.procedure
    .input(
      v.object({
        dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
        id: v.pipe(
          v.string(),
          v.metadata({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
        ),
        load: v.optional(v.boolean(), true),
        fields: v.optional(v.string(), 'id,dataEntityId,isNewsletterOptIn,createdBy'),
      }),
    )
    .output(v.array(ListversionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesDataEntityNameDocumentsIdVersionsVersionId: t.procedure
    .input(
      v.object({
        dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
        id: v.pipe(
          v.string(),
          v.metadata({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
        ),
        versionId: v.optional(v.string(), '123456789abc'),
      }),
    )
    .output(GetversionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataentitiesDataEntityNameDocumentsIdVersionsVersionId: t.procedure
    .input(
      v.object({
        dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
        id: v.pipe(
          v.string(),
          v.metadata({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
        ),
        versionId: v.optional(v.string(), '{{versionId}}'),
      }),
    )
    .output(DocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesDataEntityNameIndices: t.procedure
    .input(v.object({ dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataentitiesDataEntityNameIndices: t.procedure
    .input(
      v.object({
        dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
        fields: v.pipe(v.string(), v.description('Comma-separted fields of the index')),
        multiple: v.pipe(
          v.boolean(),
          v.description(
            'Determines whether the values need to be unique. If false, values must be unique.',
          ),
        ),
        name: v.pipe(v.string(), v.description('Name to identify the index')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesDataEntityNameIndicesIndexName: t.procedure
    .input(
      v.object({
        dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
        index_name: v.pipe(v.string(), v.metadata({ examples: ['{{index_name}}'] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDataentitiesDataEntityNameIndicesIndexName: t.procedure
    .input(
      v.object({
        dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
        index_name: v.pipe(v.string(), v.metadata({ examples: ['{{index_name}}'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesDataEntityNameSchemas: t.procedure
    .input(v.object({ dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesDataEntityNameSchemasSchemaName: t.procedure
    .input(
      v.object({
        dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
        schemaName: v.pipe(v.string(), v.metadata({ examples: ['{{schema}}'] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataentitiesDataEntityNameSchemasSchemaName: t.procedure
    .input(
      v.object({
        dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
        schemaName: v.pipe(v.string(), v.metadata({ examples: ['{{schema}}'] })),
        properties: PropertiesSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDataentitiesDataEntityNameSchemasSchemaName: t.procedure
    .input(
      v.object({
        dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
        schemaName: v.pipe(v.string(), v.metadata({ examples: ['{{schema}}'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesDataEntityNameScroll: t.procedure
    .input(
      v.object({
        dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
        _token: v.optional(v.string(), '{tokenValueExample}'),
        _fields: v.optional(v.string(), 'email,firstName,document'),
        _where: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['firstName is not null.'] })),
        ),
        _schema: v.optional(v.pipe(v.string(), v.metadata({ examples: ['schema'] }))),
        _keyword: v.optional(v.pipe(v.string(), v.metadata({ examples: ['String to search'] }))),
        _sort: v.optional(v.string(), 'firstName ASC'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesDataEntityNameSearch: t.procedure
    .input(
      v.object({
        dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
        _fields: v.optional(v.string(), 'email,firstName,document'),
        _where: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['firstName is not null.'] })),
        ),
        _schema: v.optional(v.pipe(v.string(), v.metadata({ examples: ['schema'] }))),
        _keyword: v.optional(v.pipe(v.string(), v.metadata({ examples: ['String to search'] }))),
        _sort: v.optional(v.string(), 'firstName ASC'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
