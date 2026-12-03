import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BooleanSchema, InstanceTagKeySetSchema } from '../components'

const t = initTRPC.create()

export const ActionRegisterInstanceEventNotificationAttributesRouter = t.router({
  getActionRegisterInstanceEventNotificationAttributes: t.procedure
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
                      'Indicates whether to register all tag keys in the current Region. Specify <code>true</code> to register all tag keys.',
                    ),
                  ),
                ]),
                InstanceTagKeys: v.intersect([
                  InstanceTagKeySetSchema,
                  v.pipe(v.any(), v.description('The tag keys to register.')),
                ]),
              }),
            ),
            v.description(
              'Information about the tag keys to register for the current Region. You can either specify individual tag keys or register all tag keys in the current Region. You must specify either <code>IncludeAllTagsOfInstance</code> or <code>InstanceTagKeys</code> in the request',
            ),
          ),
        ),
        Action: v.literal('RegisterInstanceEventNotificationAttributes'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRegisterInstanceEventNotificationAttributes: t.procedure
    .input(
      v.object({
        Action: v.literal('RegisterInstanceEventNotificationAttributes'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
