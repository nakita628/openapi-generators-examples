import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        maxResult: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        projectArn: z.intersection(
          DeviceFarmArnSchema,
          z.any().meta({ description: 'ARN of a <a>TestGridProject</a>.' }),
        ),
        status: z
          .intersection(
            TestGridSessionStatusSchema,
            z.any().meta({ description: 'Return only sessions in this state.' }),
          )
          .exactOptional(),
        creationTimeAfter: z
          .intersection(
            DateTimeSchema,
            z.any().meta({ description: 'Return only sessions created after this time.' }),
          )
          .exactOptional(),
        creationTimeBefore: z
          .intersection(
            DateTimeSchema,
            z.any().meta({ description: 'Return only sessions created before this time.' }),
          )
          .exactOptional(),
        endTimeAfter: z
          .intersection(
            DateTimeSchema,
            z.any().meta({ description: 'Return only sessions that ended after this time.' }),
          )
          .exactOptional(),
        endTimeBefore: z
          .intersection(
            DateTimeSchema,
            z.any().meta({ description: 'Return only sessions that ended before this time.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListTestGridSessionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
