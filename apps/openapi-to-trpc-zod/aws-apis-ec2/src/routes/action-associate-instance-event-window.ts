import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DedicatedHostIdListSchema, InstanceIdListSchema, TagListSchema } from '../components'

const t = initTRPC.create()

export const ActionAssociateInstanceEventWindowRouter = t.router({
  getActionAssociateInstanceEventWindow: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        InstanceEventWindowId: z.string(),
        AssociationTarget: z
          .object({
            InstanceIds: z
              .intersection(
                InstanceIdListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The IDs of the instances to associate with the event window. If the instance is on a Dedicated Host, you can't specify the Instance ID parameter; you must use the Dedicated Host ID parameter.",
                  }),
              )
              .exactOptional(),
            InstanceTags: z
              .intersection(
                TagListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The instance tags to associate with the event window. Any instances associated with the tags will be associated with the event window.',
                  }),
              )
              .exactOptional(),
            DedicatedHostIds: z
              .intersection(
                DedicatedHostIdListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The IDs of the Dedicated Hosts to associate with the event window.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'One or more targets associated with the specified event window. Only one <i>type</i> of target (instance ID, instance tag, or Dedicated Host ID) can be associated with an event window.',
          }),
        Action: z.literal('AssociateInstanceEventWindow'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateInstanceEventWindow: t.procedure
    .input(
      z.object({
        Action: z.literal('AssociateInstanceEventWindow'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
