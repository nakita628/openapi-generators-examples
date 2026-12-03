import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  CollectionResponsePublicCrmObjectTagNoPagingSchema,
  PublicAndFilterBranchSchema,
  PublicAssociationFilterBranchSchema,
  PublicCrmObjectTagSchema,
  PublicNotAllFilterBranchSchema,
  PublicNotAnyFilterBranchSchema,
  PublicOrFilterBranchSchema,
  PublicRestrictedFilterBranchSchema,
  PublicUnifiedEventsFilterBranchSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmObjectTags202609ObjectTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectTypeId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponsePublicCrmObjectTagNoPagingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjectTags202609ObjectTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectTypeId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          color: Schema.String.annotate({
            description: 'The color associated with the CRM object tag. It is a string value.',
            jsonSchemaExamples: [null],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A string providing additional information about the CRM object tag.',
              jsonSchemaExamples: [null],
            }),
          ),
          displayOrder: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'An integer indicating the order in which the tag should be displayed.',
            jsonSchemaExamples: [null],
          }),
          filterBranch: Schema.Union([
            PublicOrFilterBranchSchema,
            PublicAndFilterBranchSchema,
            PublicNotAllFilterBranchSchema,
            PublicNotAnyFilterBranchSchema,
            PublicRestrictedFilterBranchSchema,
            PublicUnifiedEventsFilterBranchSchema,
            PublicAssociationFilterBranchSchema,
          ]).annotate({
            description:
              'Defines the filter criteria for the CRM object tag. It can be one of several filter branch types.',
            jsonSchemaExamples: [null],
          }),
          filterPipelineIds: Schema.Array(
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ).annotate({
            description:
              'An array of strings representing the IDs of the pipelines to which the tag applies.',
            jsonSchemaExamples: [null],
          }),
          name: Schema.String.annotate({
            description: 'The name of the CRM object tag. It is a string value.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicCrmObjectTagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmObjectTags202609ObjectTypeIdTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectTypeId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          tagId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicCrmObjectTagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmObjectTags202609ObjectTypeIdTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectTypeId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          tagId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [null] }),
          color: Schema.String.annotate({
            description: 'A string specifying the color associated with the CRM object tag.',
            jsonSchemaExamples: [null],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A string providing a description of the CRM object tag.',
              jsonSchemaExamples: [null],
            }),
          ),
          filterBranch: Schema.Union([
            PublicOrFilterBranchSchema,
            PublicAndFilterBranchSchema,
            PublicNotAllFilterBranchSchema,
            PublicNotAnyFilterBranchSchema,
            PublicRestrictedFilterBranchSchema,
            PublicUnifiedEventsFilterBranchSchema,
            PublicAssociationFilterBranchSchema,
          ]).annotate({
            description:
              'An object that defines the filter branch for the CRM object tag. It can be one of several filter branch types, such as PublicOrFilterBranch or PublicAndFilterBranch.',
            jsonSchemaExamples: [null],
          }),
          filterPipelineIds: Schema.Array(
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ).annotate({
            description:
              'An array of strings representing the IDs of the pipelines to which the CRM object tag is applicable.',
            jsonSchemaExamples: [null],
          }),
          name: Schema.String.annotate({
            description: 'A string representing the name of the CRM object tag.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicCrmObjectTagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmObjectTags202609ObjectTypeIdTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectTypeId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          tagId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmObjectTags202609ObjectTypeIdTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectTypeId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          tagId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [null] }),
          color: Schema.Struct({}).annotate({
            description: 'An object representing the new color for the CRM object tag.',
            jsonSchemaExamples: [null],
          }),
          description: Schema.Struct({}).annotate({
            description: 'An object representing the new description for the CRM object tag.',
            jsonSchemaExamples: [null],
          }),
          filterBranch: Schema.Struct({}).annotate({
            description: 'An object representing the new filter branch for the CRM object tag.',
            jsonSchemaExamples: [null],
          }),
          filterPipelineIds: Schema.Struct({}).annotate({
            description:
              'An object representing the new set of pipeline IDs associated with the CRM object tag.',
            jsonSchemaExamples: [null],
          }),
          name: Schema.Struct({}).annotate({
            description: 'An object representing the new name for the CRM object tag.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicCrmObjectTagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
