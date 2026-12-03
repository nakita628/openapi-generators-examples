import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListActivitiesResponseSchema } from '../components'

const t = initTRPC.create()

export const activitiesRouter = t.router({
  getActivities: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        'drive.ancestorId': z.string().exactOptional(),
        'drive.fileId': z.string().exactOptional(),
        groupingStrategy: z.enum(['driveUi', 'none']).exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        source: z.string().exactOptional(),
        userId: z.string().exactOptional(),
      }),
    )
    .output(ListActivitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
