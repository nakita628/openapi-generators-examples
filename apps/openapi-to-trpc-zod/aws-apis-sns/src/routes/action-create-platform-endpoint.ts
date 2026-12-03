import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionCreatePlatformEndpointRouter = t.router({
  getActionCreatePlatformEndpoint: t.procedure
    .input(
      z.object({
        PlatformApplicationArn: z.string(),
        Token: z.string(),
        CustomUserData: z.string().exactOptional(),
        Attributes: z.record(z.string(), StringSchema).exactOptional(),
        Action: z.literal('CreatePlatformEndpoint'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreatePlatformEndpoint: t.procedure
    .input(
      z.object({ Action: z.literal('CreatePlatformEndpoint'), Version: z.literal('2010-03-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
