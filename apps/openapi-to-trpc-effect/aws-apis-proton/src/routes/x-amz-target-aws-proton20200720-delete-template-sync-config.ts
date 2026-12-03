import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteTemplateSyncConfigInputSchema,
  DeleteTemplateSyncConfigOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720DeleteTemplateSyncConfigRouter = t.router({
  postXAmzTargetAwsProton20200720DeleteTemplateSyncConfig: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteTemplateSyncConfigInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteTemplateSyncConfigOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
