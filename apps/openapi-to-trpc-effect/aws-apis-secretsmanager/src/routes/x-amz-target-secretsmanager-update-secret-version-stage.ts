import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateSecretVersionStageRequestSchema,
  UpdateSecretVersionStageResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSecretsmanagerUpdateSecretVersionStageRouter = t.router({
  postXAmzTargetSecretsmanagerUpdateSecretVersionStage: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateSecretVersionStageRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateSecretVersionStageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
