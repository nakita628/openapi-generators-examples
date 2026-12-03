import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PolicyDescriptorTypeSchema,
  ProvidedContextSchema,
  TagKeyTypeSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const ActionAssumeRoleRouter = t.router({
  getActionAssumeRole: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          RoleArn: Schema.String.check(
            Schema.isPattern(
              /[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]+/,
            ),
            Schema.makeFilter((input) => [...input].length >= 20, {
              expected: 'a string of at least 20 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          RoleSessionName: Schema.String.check(
            Schema.isPattern(/[\w+=,.@-]*/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          PolicyArns: Schema.optionalKey(Schema.Array(PolicyDescriptorTypeSchema)),
          Policy: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          DurationSeconds: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(900),
              Schema.isLessThanOrEqualTo(43200),
            ),
          ),
          Tags: Schema.optionalKey(Schema.Array(TagSchema).check(Schema.isMaxLength(50))),
          TransitiveTagKeys: Schema.optionalKey(
            Schema.Array(TagKeyTypeSchema).check(Schema.isMaxLength(50)),
          ),
          ExternalId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w+=,.@:\/-]*/),
              Schema.makeFilter((input) => [...input].length >= 2, {
                expected: 'a string of at least 2 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 1224, {
                expected: 'a string of at most 1224 characters',
              }),
            ),
          ),
          SerialNumber: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w+=\/:,.@-]*/),
              Schema.makeFilter((input) => [...input].length >= 9, {
                expected: 'a string of at least 9 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          TokenCode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\d]*/),
              Schema.makeFilter((input) => [...input].length === 6, {
                expected: 'a string of 6 characters',
              }),
            ),
          ),
          SourceIdentity: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w+=,.@-]*/),
              Schema.makeFilter((input) => [...input].length >= 2, {
                expected: 'a string of at least 2 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ),
          ),
          ProvidedContexts: Schema.optionalKey(
            Schema.Array(ProvidedContextSchema).check(Schema.isMaxLength(5)),
          ),
          Action: Schema.Literal('AssumeRole'),
          Version: Schema.Literal('2011-06-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssumeRole: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('AssumeRole'),
          Version: Schema.Literal('2011-06-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
