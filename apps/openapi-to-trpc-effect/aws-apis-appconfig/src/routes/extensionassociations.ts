import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ExtensionAssociationSchema,
  ExtensionAssociationsSchema,
  StringWithLengthBetween1And2048Schema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const extensionassociationsRouter = t.router({
  getExtensionassociations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource_identifier: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /arn:(aws[a-zA-Z-]*)?:[a-z]+:([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1})?:(\d{12})?:[a-zA-Z0-9-_\/:.]+/,
              ),
              Schema.makeFilter((input) => [...input].length >= 20, {
                expected: 'a string of at least 20 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          extension_identifier: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          extension_version_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          max_results: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            ),
          ),
          next_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExtensionAssociationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtensionassociations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ExtensionIdentifier: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({
            description: 'The name, the ID, or the Amazon Resource Name (ARN) of the extension.',
          }),
          ExtensionVersionNumber: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The version number of the extension. If not specified, AppConfig uses the maximum version of the extension.',
            }),
          ),
          ResourceIdentifier: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({
            description: 'The ARN of an application, configuration profile, or environment.',
          }),
          Parameters: Schema.optionalKey(
            Schema.Record(Schema.String, StringWithLengthBetween1And2048Schema).annotate({
              description:
                'The parameter names and values defined in the extensions. Extension parameters marked <code>Required</code> must be entered for this field.',
            }),
          ),
          Tags: Schema.optionalKey(
            Schema.Record(Schema.String, TagValueSchema).annotate({
              description:
                'Adds one or more tags for the specified extension association. Tags are metadata that help you categorize resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. ',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExtensionAssociationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtensionassociationsExtensionAssociationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ExtensionAssociationId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExtensionAssociationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtensionassociationsExtensionAssociationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ExtensionAssociationId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExtensionassociationsExtensionAssociationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ExtensionAssociationId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)),
          Parameters: Schema.optionalKey(
            Schema.Record(Schema.String, StringWithLengthBetween1And2048Schema).annotate({
              description: 'The parameter names and values defined in the extension.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExtensionAssociationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
