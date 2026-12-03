import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        limit: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        resourceType: z.intersection(
          ResourceTypeSchema,
          z.any().meta({ description: 'The resource type.' }),
        ),
        resourceId: z.intersection(
          ResourceIdSchema,
          z
            .any()
            .meta({
              description: 'The ID of the resource (for example., <code>sg-xxxxxx</code>).',
            }),
        ),
        laterTime: z
          .intersection(
            LaterTimeSchema,
            z
              .any()
              .meta({
                description:
                  'The time stamp that indicates a later time. If not specified, current time is taken.',
              }),
          )
          .exactOptional(),
        earlierTime: z
          .intersection(
            EarlierTimeSchema,
            z
              .any()
              .meta({
                description:
                  'The time stamp that indicates an earlier time. If not specified, the action returns paginated results that contain configuration items that start when the first configuration item was recorded.',
              }),
          )
          .exactOptional(),
        chronologicalOrder: z
          .intersection(
            ChronologicalOrderSchema,
            z
              .any()
              .meta({
                description:
                  'The chronological order for configuration items listed. By default, the results are listed in reverse chronological order.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetResourceConfigHistoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
