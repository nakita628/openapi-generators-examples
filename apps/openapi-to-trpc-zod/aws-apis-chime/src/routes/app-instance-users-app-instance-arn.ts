import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListAppInstanceUsersResponseSchema } from '../components'

const t = initTRPC.create()

export const appInstanceUsersAppInstanceArnRouter = t.router({
  getAppInstanceUsersAppInstanceArn: t.procedure
    .input(
      z.object({
        'app-instance-arn': z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        'max-results': z.int().min(1).max(50).exactOptional(),
        'next-token': z.string().regex(/.*/).min(0).max(2048).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListAppInstanceUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
