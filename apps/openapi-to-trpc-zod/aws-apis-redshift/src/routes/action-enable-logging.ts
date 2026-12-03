import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionEnableLoggingRouter = t.router({
  getActionEnableLogging: t.procedure
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        BucketName: z.string().max(2147483647).exactOptional(),
        S3KeyPrefix: z.string().max(2147483647).exactOptional(),
        LogDestinationType: z.enum(['s3', 'cloudwatch']).exactOptional(),
        LogExports: z.array(StringSchema).exactOptional(),
        Action: z.literal('EnableLogging'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableLogging: t.procedure
    .input(z.object({ Action: z.literal('EnableLogging'), Version: z.literal('2012-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
