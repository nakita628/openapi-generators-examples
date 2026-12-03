import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BooleanSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyVolumeAttributeRouter = t.router({
  getActionModifyVolumeAttribute: t.procedure
    .input(
      z.object({
        AutoEnableIO: z
          .object({
            Value: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Describes a value for a resource attribute that is a Boolean value.',
          })
          .exactOptional(),
        VolumeId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('ModifyVolumeAttribute'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVolumeAttribute: t.procedure
    .input(
      z.object({ Action: z.literal('ModifyVolumeAttribute'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
