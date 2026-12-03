import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ModifyInstanceGroupsInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceModifyInstanceGroupsRouter = t.router({
  postXAmzTargetElasticMapReduceModifyInstanceGroups: t.procedure
    .input(Schema.toStandardSchemaV1(ModifyInstanceGroupsInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
