import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ClientIDTypeSchema, TagSchema, ThumbprintTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateOpenIDConnectProviderRouter = t.router({
  getActionCreateOpenIDConnectProvider: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Url: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description:
              'Contains a URL that specifies the endpoint for an OpenID Connect provider.',
          }),
          ClientIDList: Schema.optionalKey(Schema.Array(ClientIDTypeSchema)),
          ThumbprintList: Schema.Array(ThumbprintTypeSchema).annotate({
            description: 'Contains a list of thumbprints of identity provider server certificates.',
          }),
          Tags: Schema.optionalKey(Schema.Array(TagSchema).check(Schema.isMaxLength(50))),
          Action: Schema.Literal('CreateOpenIDConnectProvider'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateOpenIDConnectProvider: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CreateOpenIDConnectProvider'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
