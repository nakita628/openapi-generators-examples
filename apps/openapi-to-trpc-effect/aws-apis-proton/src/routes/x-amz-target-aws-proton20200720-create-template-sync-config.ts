import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateTemplateSyncConfigInputSchema,
  CreateTemplateSyncConfigOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720CreateTemplateSyncConfigRouter = t.router({
  postXAmzTargetAwsProton20200720CreateTemplateSyncConfig: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTemplateSyncConfigInputSchema))
    .output(Schema.toStandardSchemaV1(CreateTemplateSyncConfigOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
