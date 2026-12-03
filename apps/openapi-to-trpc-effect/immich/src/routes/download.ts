import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DownloadResponseDtoSchema } from '../components'

const t = initTRPC.create()

export const downloadRouter = t.router({
  postDownloadArchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          archiveName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the archive to download, without extension',
            }),
          ),
          assetIds: Schema.Array(
            Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ).annotate({ description: 'Asset IDs' }),
          edited: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Download edited asset if available' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDownloadInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          albumId: Schema.optionalKey(
            Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ).annotate({ description: 'Album ID to download' }),
          ),
          archiveSize: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(9007199254740991),
            ).annotate({ description: 'Archive size limit in bytes' }),
          ),
          assetIds: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isUUID(),
                Schema.isPattern(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
                ),
              ),
            ).annotate({ description: 'Asset IDs to download' }),
          ),
          userId: Schema.optionalKey(
            Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ).annotate({ description: 'User ID to download assets from' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DownloadResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
