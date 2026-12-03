import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DedicatedHostIdListSchema, InstanceIdListSchema, TagListSchema } from '../components'

const t = initTRPC.create()

export const ActionDisassociateInstanceEventWindowRouter = t.router({
  getActionDisassociateInstanceEventWindow: t.procedure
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
                  v.description('The IDs of the instances to disassociate from the event window.'),
                ),
              ]),
              InstanceTags: v.intersect([
                TagListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The instance tags to disassociate from the event window. Any instances associated with the tags will be disassociated from the event window.',
                  ),
                ),
              ]),
              DedicatedHostIds: v.intersect([
                DedicatedHostIdListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The IDs of the Dedicated Hosts to disassociate from the event window.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The targets to disassociate from the specified event window.'),
        ),
        Action: v.literal('DisassociateInstanceEventWindow'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateInstanceEventWindow: t.procedure
    .input(
      v.object({
        Action: v.literal('DisassociateInstanceEventWindow'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
