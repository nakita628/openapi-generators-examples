import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteServiceSyncConfigInputSchema,
  DeleteServiceSyncConfigOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720DeleteServiceSyncConfigRouter = t.router({
  postXAmzTargetAwsProton20200720DeleteServiceSyncConfig: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteServiceSyncConfigInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteServiceSyncConfigOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
