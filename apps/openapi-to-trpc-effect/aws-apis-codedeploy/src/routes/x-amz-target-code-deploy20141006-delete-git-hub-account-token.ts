import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteGitHubAccountTokenInputSchema,
  DeleteGitHubAccountTokenOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006DeleteGitHubAccountTokenRouter = t.router({
  postXAmzTargetCodeDeploy20141006DeleteGitHubAccountToken: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteGitHubAccountTokenInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteGitHubAccountTokenOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
