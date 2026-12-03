import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ChronologicalOrderSchema,
  EarlierTimeSchema,
  GetResourceConfigHistoryResponseSchema,
  LaterTimeSchema,
  ResourceIdSchema,
  ResourceTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetResourceConfigHistoryRouter = t.router({
  postXAmzTargetStarlingDoveServiceGetResourceConfigHistory: t.procedure
    .input(
      v.object({
        limit: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        resourceType: v.intersect([
          ResourceTypeSchema,
          v.pipe(v.any(), v.description('The resource type.')),
        ]),
        resourceId: v.intersect([
          ResourceIdSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the resource (for example., <code>sg-xxxxxx</code>).'),
          ),
        ]),
        laterTime: v.optional(
          v.intersect([
            LaterTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                'The time stamp that indicates a later time. If not specified, current time is taken.',
              ),
            ),
          ]),
        ),
        earlierTime: v.optional(
          v.intersect([
            EarlierTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                'The time stamp that indicates an earlier time. If not specified, the action returns paginated results that contain configuration items that start when the first configuration item was recorded.',
              ),
            ),
          ]),
        ),
        chronologicalOrder: v.optional(
          v.intersect([
            ChronologicalOrderSchema,
            v.pipe(
              v.any(),
              v.description(
                'The chronological order for configuration items listed. By default, the results are listed in reverse chronological order.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(GetResourceConfigHistoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
