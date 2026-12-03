import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DateTimeSchema,
  DeviceFarmArnSchema,
  ListTestGridSessionsResultSchema,
  TestGridSessionStatusSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListTestGridSessionsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListTestGridSessions: t.procedure
    .input(
      v.object({
        maxResult: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        projectArn: v.intersect([
          DeviceFarmArnSchema,
          v.pipe(v.any(), v.description('ARN of a <a>TestGridProject</a>.')),
        ]),
        status: v.optional(
          v.intersect([
            TestGridSessionStatusSchema,
            v.pipe(v.any(), v.description('Return only sessions in this state.')),
          ]),
        ),
        creationTimeAfter: v.optional(
          v.intersect([
            DateTimeSchema,
            v.pipe(v.any(), v.description('Return only sessions created after this time.')),
          ]),
        ),
        creationTimeBefore: v.optional(
          v.intersect([
            DateTimeSchema,
            v.pipe(v.any(), v.description('Return only sessions created before this time.')),
          ]),
        ),
        endTimeAfter: v.optional(
          v.intersect([
            DateTimeSchema,
            v.pipe(v.any(), v.description('Return only sessions that ended after this time.')),
          ]),
        ),
        endTimeBefore: v.optional(
          v.intersect([
            DateTimeSchema,
            v.pipe(v.any(), v.description('Return only sessions that ended before this time.')),
          ]),
        ),
      }),
    )
    .output(ListTestGridSessionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
