import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DedicatedHostIdListSchema, InstanceIdListSchema, TagListSchema } from '../components'

const t = initTRPC.create()

export const ActionAssociateInstanceEventWindowRouter = t.router({
  getActionAssociateInstanceEventWindow: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        InstanceEventWindowId: v.string(),
        AssociationTarget: v.pipe(
          v.partial(
            v.object({
              InstanceIds: v.intersect([
                InstanceIdListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "The IDs of the instances to associate with the event window. If the instance is on a Dedicated Host, you can't specify the Instance ID parameter; you must use the Dedicated Host ID parameter.",
                  ),
                ),
              ]),
              InstanceTags: v.intersect([
                TagListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The instance tags to associate with the event window. Any instances associated with the tags will be associated with the event window.',
                  ),
                ),
              ]),
              DedicatedHostIds: v.intersect([
                DedicatedHostIdListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The IDs of the Dedicated Hosts to associate with the event window.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'One or more targets associated with the specified event window. Only one <i>type</i> of target (instance ID, instance tag, or Dedicated Host ID) can be associated with an event window.',
          ),
        ),
        Action: v.literal('AssociateInstanceEventWindow'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateInstanceEventWindow: t.procedure
    .input(
      v.object({
        Action: v.literal('AssociateInstanceEventWindow'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
