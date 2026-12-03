import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BooleanSchema, InstanceTagKeySetSchema } from '../components'

const t = initTRPC.create()

export const ActionRegisterInstanceEventNotificationAttributesRouter = t.router({
  getActionRegisterInstanceEventNotificationAttributes: t.procedure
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
                      'Indicates whether to register all tag keys in the current Region. Specify <code>true</code> to register all tag keys.',
                  }),
              )
              .exactOptional(),
            InstanceTagKeys: z
              .intersection(
                InstanceTagKeySetSchema,
                z.any().meta({ description: 'The tag keys to register.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Information about the tag keys to register for the current Region. You can either specify individual tag keys or register all tag keys in the current Region. You must specify either <code>IncludeAllTagsOfInstance</code> or <code>InstanceTagKeys</code> in the request',
          })
          .exactOptional(),
        Action: z.literal('RegisterInstanceEventNotificationAttributes'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRegisterInstanceEventNotificationAttributes: t.procedure
    .input(
      z.object({
        Action: z.literal('RegisterInstanceEventNotificationAttributes'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
