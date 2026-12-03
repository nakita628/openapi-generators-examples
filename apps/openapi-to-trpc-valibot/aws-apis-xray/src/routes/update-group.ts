import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NullableBooleanSchema, UpdateGroupResultSchema } from '../components'

const t = initTRPC.create()

export const UpdateGroupRouter = t.router({
  postUpdateGroup: t.procedure
    .input(
      v.partial(
        v.object({
          GroupName: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
            v.description('The case-sensitive name of the group.'),
          ),
          GroupARN: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(400)),
            v.description('The ARN that was generated upon creation.'),
          ),
          FilterExpression: v.pipe(
            v.string(),
            v.description(
              'The updated filter expression defining criteria by which to group traces.',
            ),
          ),
          InsightsConfiguration: v.pipe(
            v.partial(
              v.object({
                InsightsEnabled: v.intersect([
                  NullableBooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Set the InsightsEnabled value to true to enable insights or false to disable insights.',
                    ),
                  ),
                ]),
                NotificationsEnabled: v.intersect([
                  NullableBooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Set the NotificationsEnabled value to true to enable insights notifications. Notifications can only be enabled on a group with InsightsEnabled set to true.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The structure containing configurations related to insights.'),
          ),
        }),
      ),
    )
    .output(UpdateGroupResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
