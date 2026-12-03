import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BooleanSchema, InstanceTagKeySetSchema } from '../components'

const t = initTRPC.create()

export const ActionDeregisterInstanceEventNotificationAttributesRouter = t.router({
  getActionDeregisterInstanceEventNotificationAttributes: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        InstanceTagAttribute: v.optional(
          v.pipe(
            v.partial(
              v.object({
                IncludeAllTagsOfInstance: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Indicates whether to deregister all tag keys in the current Region. Specify <code>false</code> to deregister all tag keys.',
                    ),
                  ),
                ]),
                InstanceTagKeys: v.intersect([
                  InstanceTagKeySetSchema,
                  v.pipe(v.any(), v.description('Information about the tag keys to deregister.')),
                ]),
              }),
            ),
            v.description(
              'Information about the tag keys to deregister for the current Region. You can either specify individual tag keys or deregister all tag keys in the current Region. You must specify either <code>IncludeAllTagsOfInstance</code> or <code>InstanceTagKeys</code> in the request',
            ),
          ),
        ),
        Action: v.literal('DeregisterInstanceEventNotificationAttributes'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeregisterInstanceEventNotificationAttributes: t.procedure
    .input(
      v.object({
        Action: v.literal('DeregisterInstanceEventNotificationAttributes'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
