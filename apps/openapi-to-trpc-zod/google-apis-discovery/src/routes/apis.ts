import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DirectoryListSchema, RestDescriptionSchema } from '../components'

const t = initTRPC.create()

export const apisRouter = t.router({
  getApis: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        name: z.string().exactOptional(),
        preferred: z.boolean().exactOptional(),
      }),
    )
    .output(DirectoryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiVersionRest: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        api: z.string(),
        version: z.string(),
      }),
    )
    .output(RestDescriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
