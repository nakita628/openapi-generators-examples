import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DedicatedHostIdListSchema, InstanceIdListSchema, TagListSchema } from '../components'

const t = initTRPC.create()

export const ActionDisassociateInstanceEventWindowRouter = t.router({
  getActionDisassociateInstanceEventWindow: t.procedure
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
                    description: 'The IDs of the instances to disassociate from the event window.',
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
                      'The instance tags to disassociate from the event window. Any instances associated with the tags will be disassociated from the event window.',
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
                      'The IDs of the Dedicated Hosts to disassociate from the event window.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The targets to disassociate from the specified event window.' }),
        Action: z.literal('DisassociateInstanceEventWindow'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateInstanceEventWindow: t.procedure
    .input(
      z.object({
        Action: z.literal('DisassociateInstanceEventWindow'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
