import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GitHubAuthProviderListResponseSchema,
  GitHubAuthProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const githubAuthProvidersRouter = t.router({
  getGithubAuthProvidersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(GitHubAuthProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGithubAuthProviders: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        page_cursor: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(GitHubAuthProviderListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
