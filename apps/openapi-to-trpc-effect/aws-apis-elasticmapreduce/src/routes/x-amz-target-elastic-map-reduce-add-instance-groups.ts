import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AddInstanceGroupsInputSchema, AddInstanceGroupsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceAddInstanceGroupsRouter = t.router({
  postXAmzTargetElasticMapReduceAddInstanceGroups: t.procedure
    .input(Schema.toStandardSchemaV1(AddInstanceGroupsInputSchema))
    .output(Schema.toStandardSchemaV1(AddInstanceGroupsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
