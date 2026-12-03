import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListGitHubAccountTokenNamesInputSchema,
  ListGitHubAccountTokenNamesOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006ListGitHubAccountTokenNamesRouter = t.router({
  postXAmzTargetCodeDeploy20141006ListGitHubAccountTokenNames: t.procedure
    .input(Schema.toStandardSchemaV1(ListGitHubAccountTokenNamesInputSchema))
    .output(Schema.toStandardSchemaV1(ListGitHubAccountTokenNamesOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
