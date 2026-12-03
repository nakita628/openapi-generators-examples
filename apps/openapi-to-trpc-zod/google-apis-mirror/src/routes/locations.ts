import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const locationsRouter = t.router({
  getLocations: t.procedure
    .input(
      z.object({
        alt: z.literal('json').default('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocationsId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').default('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        id: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
