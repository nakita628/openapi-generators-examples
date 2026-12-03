import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateServiceSyncConfigInputSchema,
  CreateServiceSyncConfigOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720CreateServiceSyncConfigRouter = t.router({
  postXAmzTargetAwsProton20200720CreateServiceSyncConfig: t.procedure
    .input(Schema.toStandardSchemaV1(CreateServiceSyncConfigInputSchema))
    .output(Schema.toStandardSchemaV1(CreateServiceSyncConfigOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
