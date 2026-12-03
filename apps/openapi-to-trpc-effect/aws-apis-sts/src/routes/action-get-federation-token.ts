import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PolicyDescriptorTypeSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionGetFederationTokenRouter = t.router({
  getActionGetFederationToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.String.check(
            Schema.isPattern(/[\w+=,.@-]*/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ),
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
          PolicyArns: Schema.optionalKey(Schema.Array(PolicyDescriptorTypeSchema)),
          DurationSeconds: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(900),
              Schema.isLessThanOrEqualTo(129600),
            ),
          ),
          Tags: Schema.optionalKey(Schema.Array(TagSchema).check(Schema.isMaxLength(50))),
          Action: Schema.Literal('GetFederationToken'),
          Version: Schema.Literal('2011-06-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetFederationToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('GetFederationToken'),
          Version: Schema.Literal('2011-06-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
