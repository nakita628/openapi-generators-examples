import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateSAMLProviderRouter = t.router({
  getActionCreateSAMLProvider: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SAMLMetadataDocument: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1000, {
              expected: 'a string of at least 1000 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 10000000, {
              expected: 'a string of at most 10000000 characters',
            }),
          ),
          Name: Schema.String.check(
            Schema.isPattern(/[\w._-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          Tags: Schema.optionalKey(Schema.Array(TagSchema).check(Schema.isMaxLength(50))),
          Action: Schema.Literal('CreateSAMLProvider'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateSAMLProvider: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CreateSAMLProvider'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
