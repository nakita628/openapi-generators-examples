import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListActivitiesResponseSchema } from '../components'

const t = initTRPC.create()

export const activitiesRouter = t.router({
  getActivities: t.procedure
    .input(
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          userIp: v.string(),
          'drive.ancestorId': v.string(),
          'drive.fileId': v.string(),
          groupingStrategy: v.picklist(['driveUi', 'none']),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
          source: v.string(),
          userId: v.string(),
        }),
      ),
    )
    .output(ListActivitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
