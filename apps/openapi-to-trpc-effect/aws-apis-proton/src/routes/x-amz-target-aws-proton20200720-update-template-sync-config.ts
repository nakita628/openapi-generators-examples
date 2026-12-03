import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateTemplateSyncConfigInputSchema,
  UpdateTemplateSyncConfigOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720UpdateTemplateSyncConfigRouter = t.router({
  postXAmzTargetAwsProton20200720UpdateTemplateSyncConfig: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateTemplateSyncConfigInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateTemplateSyncConfigOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
