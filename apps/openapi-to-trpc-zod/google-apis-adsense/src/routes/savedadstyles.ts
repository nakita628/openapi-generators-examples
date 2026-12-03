import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SavedAdStyleSchema, SavedAdStylesSchema } from '../components'

const t = initTRPC.create()

export const savedadstylesRouter = t.router({
  getSavedadstyles: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        maxResults: z.int().min(0).max(10000).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(SavedAdStylesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSavedadstylesSavedAdStyleId: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        savedAdStyleId: z.string(),
      }),
    )
    .output(SavedAdStyleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
