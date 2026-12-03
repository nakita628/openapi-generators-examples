import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeBundleResultSchema,
  ExportBundleResultSchema,
  ListBundlesResultSchema,
} from '../components'

const t = initTRPC.create()

export const bundlesRouter = t.router({
  getBundlesBundleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bundleId: Schema.String.annotate({ description: ' Unique bundle identifier. ' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeBundleResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBundlesBundleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bundleId: Schema.String.annotate({ description: ' Unique bundle identifier. ' }),
          projectId: Schema.optionalKey(
            Schema.String.annotate({ description: ' Unique project identifier. ' }),
          ),
          platform: Schema.optionalKey(
            Schema.Literals([
              'OSX',
              'WINDOWS',
              'LINUX',
              'OBJC',
              'SWIFT',
              'ANDROID',
              'JAVASCRIPT',
            ]).annotate({
              description: ' Developer desktop or target mobile app or website platform. ',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExportBundleResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBundles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: ' Maximum number of records to list in a single response. ',
            }),
          ),
          nextToken: Schema.optionalKey(
            Schema.String.annotate({
              description:
                ' Pagination token. Set to null to start listing records from start. If non-null pagination token is returned in a result, then pass its value in here in another request to list more entries. ',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListBundlesResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
