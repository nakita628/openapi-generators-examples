import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BooleanSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyVolumeAttributeRouter = t.router({
  getActionModifyVolumeAttribute: t.procedure
    .input(
      v.object({
        AutoEnableIO: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Value: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Describes a value for a resource attribute that is a Boolean value.'),
          ),
        ),
        VolumeId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('ModifyVolumeAttribute'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVolumeAttribute: t.procedure
    .input(
      v.object({ Action: v.literal('ModifyVolumeAttribute'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
