import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeBundleResultSchema,
  ExportBundleResultSchema,
  ListBundlesResultSchema,
} from '../components'

const t = initTRPC.create()

export const bundlesRouter = t.router({
  getBundlesBundleId: t.procedure
    .input(z.object({ bundleId: z.string().meta({ description: ' Unique bundle identifier. ' }) }))
    .output(DescribeBundleResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBundlesBundleId: t.procedure
    .input(
      z.object({
        bundleId: z.string().meta({ description: ' Unique bundle identifier. ' }),
        projectId: z.string().meta({ description: ' Unique project identifier. ' }).exactOptional(),
        platform: z
          .enum(['OSX', 'WINDOWS', 'LINUX', 'OBJC', 'SWIFT', 'ANDROID', 'JAVASCRIPT'])
          .meta({ description: ' Developer desktop or target mobile app or website platform. ' })
          .exactOptional(),
      }),
    )
    .output(ExportBundleResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBundles: t.procedure
    .input(
      z.object({
        maxResults: z
          .int()
          .meta({ description: ' Maximum number of records to list in a single response. ' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({
            description:
              ' Pagination token. Set to null to start listing records from start. If non-null pagination token is returned in a result, then pass its value in here in another request to list more entries. ',
          })
          .exactOptional(),
      }),
    )
    .output(ListBundlesResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
