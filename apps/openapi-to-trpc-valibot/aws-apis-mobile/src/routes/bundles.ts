import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeBundleResultSchema,
  ExportBundleResultSchema,
  ListBundlesResultSchema,
} from '../components'

const t = initTRPC.create()

export const bundlesRouter = t.router({
  getBundlesBundleId: t.procedure
    .input(v.object({ bundleId: v.pipe(v.string(), v.description(' Unique bundle identifier. ')) }))
    .output(DescribeBundleResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBundlesBundleId: t.procedure
    .input(
      v.object({
        bundleId: v.pipe(v.string(), v.description(' Unique bundle identifier. ')),
        projectId: v.optional(v.pipe(v.string(), v.description(' Unique project identifier. '))),
        platform: v.optional(
          v.pipe(
            v.picklist(['OSX', 'WINDOWS', 'LINUX', 'OBJC', 'SWIFT', 'ANDROID', 'JAVASCRIPT']),
            v.description(' Developer desktop or target mobile app or website platform. '),
          ),
        ),
      }),
    )
    .output(ExportBundleResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBundles: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(' Maximum number of records to list in a single response. '),
          ),
          nextToken: v.pipe(
            v.string(),
            v.description(
              ' Pagination token. Set to null to start listing records from start. If non-null pagination token is returned in a result, then pass its value in here in another request to list more entries. ',
            ),
          ),
        }),
      ),
    )
    .output(ListBundlesResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
