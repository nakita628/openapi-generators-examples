import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AddWorkingStorageInputSchema, AddWorkingStorageOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630AddWorkingStorageRouter = t.router({
  postXAmzTargetStorageGateway20130630AddWorkingStorage: t.procedure
    .input(Schema.toStandardSchemaV1(AddWorkingStorageInputSchema))
    .output(Schema.toStandardSchemaV1(AddWorkingStorageOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
