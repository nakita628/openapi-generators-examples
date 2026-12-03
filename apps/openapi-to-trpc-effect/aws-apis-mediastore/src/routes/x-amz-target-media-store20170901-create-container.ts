import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateContainerInputSchema, CreateContainerOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901CreateContainerRouter = t.router({
  postXAmzTargetMediaStore20170901CreateContainer: t.procedure
    .input(Schema.toStandardSchemaV1(CreateContainerInputSchema))
    .output(Schema.toStandardSchemaV1(CreateContainerOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
