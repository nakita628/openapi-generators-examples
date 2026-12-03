import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteContainerInputSchema, DeleteContainerOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901DeleteContainerRouter = t.router({
  postXAmzTargetMediaStore20170901DeleteContainer: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteContainerInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteContainerOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
