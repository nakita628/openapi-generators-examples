import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateSMBFileShareVisibilityInputSchema,
  UpdateSMBFileShareVisibilityOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630UpdateSMBFileShareVisibilityRouter = t.router({
  postXAmzTargetStorageGateway20130630UpdateSMBFileShareVisibility: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateSMBFileShareVisibilityInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateSMBFileShareVisibilityOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
