import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateSMBLocalGroupsInputSchema, UpdateSMBLocalGroupsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630UpdateSMBLocalGroupsRouter = t.router({
  postXAmzTargetStorageGateway20130630UpdateSMBLocalGroups: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateSMBLocalGroupsInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateSMBLocalGroupsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
