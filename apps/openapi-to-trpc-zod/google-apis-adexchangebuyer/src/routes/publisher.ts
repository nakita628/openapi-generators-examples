import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetPublisherProfilesByAccountIdResponseSchema } from '../components'

const t = initTRPC.create()

export const publisherRouter = t.router({
  getPublisherAccountIdProfiles: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.int(),
      }),
    )
    .output(GetPublisherProfilesByAccountIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
