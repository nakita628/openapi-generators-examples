import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GitHubAuthProviderListResponseSchema,
  GitHubAuthProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const githubAuthProvidersRouter = t.router({
  getGithubAuthProvidersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GitHubAuthProviderResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGithubAuthProviders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          page_cursor: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GitHubAuthProviderListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
