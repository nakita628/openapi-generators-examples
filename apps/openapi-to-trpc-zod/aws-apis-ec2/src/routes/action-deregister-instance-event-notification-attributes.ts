import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BooleanSchema, InstanceTagKeySetSchema } from '../components'

const t = initTRPC.create()

export const ActionDeregisterInstanceEventNotificationAttributesRouter = t.router({
  getActionDeregisterInstanceEventNotificationAttributes: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        InstanceTagAttribute: z
          .object({
            IncludeAllTagsOfInstance: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Indicates whether to deregister all tag keys in the current Region. Specify <code>false</code> to deregister all tag keys.',
                  }),
              )
              .exactOptional(),
            InstanceTagKeys: z
              .intersection(
                InstanceTagKeySetSchema,
                z.any().meta({ description: 'Information about the tag keys to deregister.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Information about the tag keys to deregister for the current Region. You can either specify individual tag keys or deregister all tag keys in the current Region. You must specify either <code>IncludeAllTagsOfInstance</code> or <code>InstanceTagKeys</code> in the request',
          })
          .exactOptional(),
        Action: z.literal('DeregisterInstanceEventNotificationAttributes'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeregisterInstanceEventNotificationAttributes: t.procedure
    .input(
      z.object({
        Action: z.literal('DeregisterInstanceEventNotificationAttributes'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
