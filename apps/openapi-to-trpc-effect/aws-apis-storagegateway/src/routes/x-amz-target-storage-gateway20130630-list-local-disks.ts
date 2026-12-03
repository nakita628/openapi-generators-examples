import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListLocalDisksInputSchema, ListLocalDisksOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630ListLocalDisksRouter = t.router({
  postXAmzTargetStorageGateway20130630ListLocalDisks: t.procedure
    .input(Schema.toStandardSchemaV1(ListLocalDisksInputSchema))
    .output(Schema.toStandardSchemaV1(ListLocalDisksOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
