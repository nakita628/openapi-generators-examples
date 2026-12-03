import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const accountRouter = t.router({
  getAccount: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          avatar_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'The avatar URL for the account.',
            }),
          ),
          github_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'The GitHub URL of the account.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the account.' }),
          ),
          type: Schema.Literals(['organization', 'user']).annotate({
            description: 'The account type. Can be a user or an organization.',
          }),
          username: Schema.String.annotate({ description: 'The username of the account.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
