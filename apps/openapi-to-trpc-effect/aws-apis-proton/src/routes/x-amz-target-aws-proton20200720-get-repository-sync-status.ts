import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetRepositorySyncStatusInputSchema,
  GetRepositorySyncStatusOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720GetRepositorySyncStatusRouter = t.router({
  postXAmzTargetAwsProton20200720GetRepositorySyncStatus: t.procedure
    .input(Schema.toStandardSchemaV1(GetRepositorySyncStatusInputSchema))
    .output(Schema.toStandardSchemaV1(GetRepositorySyncStatusOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
