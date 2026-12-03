import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AssociationSpecSchema,
  BatchInputSimplePublicObjectBatchInputForCreateSchema,
  BatchInputSimplePublicObjectBatchInputSchema,
  BatchInputSimplePublicObjectBatchInputUpsertSchema,
  BatchInputSimplePublicObjectIdSchema,
  BatchResponsePublicDefaultAssociationSchema,
  BatchResponseSimplePublicObjectSchema,
  BatchResponseSimplePublicUpsertObjectSchema,
  CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema,
  CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema,
  CollectionResponseWithTotalSimplePublicObjectSchema,
  LabelsBetweenObjectPairSchema,
  PublicGdprDeleteInputSchema,
  PublicMergeInputSchema,
  PublicObjectSearchRequestSchema,
  SimplePublicObjectIdSchema,
  SimplePublicObjectInputForCreateSchema,
  SimplePublicObjectSchema,
  SimplePublicObjectWithAssociationsSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmObjects202609Companies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          archived: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            { jsonSchemaExamples: [null] },
          ),
          associations: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              jsonSchemaExamples: [null],
            }),
          ),
          limit: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null] }),
          properties: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              jsonSchemaExamples: [null],
            }),
          ),
          propertiesWithHistory: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609Companies: t.procedure
    .input(Schema.toStandardSchemaV1(SimplePublicObjectInputForCreateSchema))
    .output(Schema.toStandardSchemaV1(SimplePublicObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609CompaniesBatchArchive: t.procedure
    .input(Schema.toStandardSchemaV1(BatchInputSimplePublicObjectIdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609CompaniesBatchCreate: t.procedure
    .input(Schema.toStandardSchemaV1(BatchInputSimplePublicObjectBatchInputForCreateSchema))
    .output(Schema.toStandardSchemaV1(BatchResponseSimplePublicObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609CompaniesBatchRead: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          archived: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            { jsonSchemaExamples: [null] },
          ),
          idProperty: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'When using a custom unique value property to retrieve records, the name of the property. Do not include this parameter if retrieving by record ID.',
              jsonSchemaExamples: [null],
            }),
          ),
          inputs: Schema.Array(SimplePublicObjectIdSchema).annotate({
            description:
              'An array of SimplePublicObjectId objects, each containing an ID that specifies which CRM objects to read in the batch operation.',
            jsonSchemaExamples: [null],
          }),
          properties: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate(
            {
              description:
                'An array of strings representing the properties to be returned for each object in the batch read operation.',
              jsonSchemaExamples: [null],
            },
          ),
          propertiesWithHistory: Schema.Array(
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ).annotate({
            description:
              'An array of strings representing the properties to be returned along with their history of previous values for each object in the batch read operation.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchResponseSimplePublicObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609CompaniesBatchUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(BatchInputSimplePublicObjectBatchInputSchema))
    .output(Schema.toStandardSchemaV1(BatchResponseSimplePublicObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609CompaniesBatchUpsert: t.procedure
    .input(Schema.toStandardSchemaV1(BatchInputSimplePublicObjectBatchInputUpsertSchema))
    .output(Schema.toStandardSchemaV1(BatchResponseSimplePublicUpsertObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609CompaniesGdprDelete: t.procedure
    .input(Schema.toStandardSchemaV1(PublicGdprDeleteInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609CompaniesMerge: t.procedure
    .input(Schema.toStandardSchemaV1(PublicMergeInputSchema))
    .output(Schema.toStandardSchemaV1(SimplePublicObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609CompaniesSearch: t.procedure
    .input(Schema.toStandardSchemaV1(PublicObjectSearchRequestSchema))
    .output(Schema.toStandardSchemaV1(CollectionResponseWithTotalSimplePublicObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmObjects202609CompaniesCompanyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String.check(Schema.isPattern(/.+/)).annotate({
            jsonSchemaExamples: [null],
          }),
          archived: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            { jsonSchemaExamples: [null] },
          ),
          associations: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              jsonSchemaExamples: [null],
            }),
          ),
          idProperty: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          properties: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              jsonSchemaExamples: [null],
            }),
          ),
          propertiesWithHistory: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SimplePublicObjectWithAssociationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmObjects202609CompaniesCompanyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String.check(Schema.isPattern(/.+/)).annotate({
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmObjects202609CompaniesCompanyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String.check(Schema.isPattern(/.+/)).annotate({
            jsonSchemaExamples: [null],
          }),
          idProperty: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          properties: Schema.Record(
            Schema.String,
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ).annotate({
            description: 'The company property values to set.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SimplePublicObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmObjects202609CompaniesCompanyIdAssociationsToObjectType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String.check(Schema.isPattern(/.+/)).annotate({
            jsonSchemaExamples: [null],
          }),
          toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          limit: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(500)))
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            fromObjectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
            fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
            toObjectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
            toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(BatchResponsePublicDefaultAssociationSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          body: Schema.Array(AssociationSpecSchema).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabelsBetweenObjectPairSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
