import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListChannelsResponseSchema } from '../components'

const t = initTRPC.create()

export const channelsAppInstanceArnRouter = t.router({
  getChannelsAppInstanceArn: t.procedure
    .input(
      z.object({
        'app-instance-arn': z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        privacy: z.enum(['PUBLIC', 'PRIVATE']).exactOptional(),
        'max-results': z.int().min(1).max(50).exactOptional(),
        'next-token': z.string().regex(/.*/).min(0).max(2048).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListChannelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
