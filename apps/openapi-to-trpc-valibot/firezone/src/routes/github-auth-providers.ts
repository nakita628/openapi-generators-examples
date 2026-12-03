import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GitHubAuthProviderListResponseSchema,
  GitHubAuthProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const githubAuthProvidersRouter = t.router({
  getGithubAuthProvidersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(GitHubAuthProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGithubAuthProviders: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          page_cursor: v.string(),
          name: v.string(),
        }),
      ),
    )
    .output(GitHubAuthProviderListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
