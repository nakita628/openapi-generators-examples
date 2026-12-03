import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DownloadResponseDtoSchema } from '../components'

const t = initTRPC.create()

export const downloadRouter = t.router({
  postDownloadArchive: t.procedure
    .input(
      z.object({
        key: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        archiveName: z
          .string()
          .meta({ description: 'The name of the archive to download, without extension' })
          .exactOptional(),
        assetIds: z
          .array(
            z
              .uuid()
              .regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
          )
          .meta({ description: 'Asset IDs' }),
        edited: z
          .boolean()
          .meta({ description: 'Download edited asset if available' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDownloadInfo: t.procedure
    .input(
      z.object({
        key: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        albumId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .meta({ description: 'Album ID to download' })
          .exactOptional(),
        archiveSize: z
          .int()
          .min(1)
          .max(9007199254740991)
          .meta({ description: 'Archive size limit in bytes' })
          .exactOptional(),
        assetIds: z
          .array(
            z
              .uuid()
              .regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
          )
          .meta({ description: 'Asset IDs to download' })
          .exactOptional(),
        userId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .meta({ description: 'User ID to download assets from' })
          .exactOptional(),
      }),
    )
    .output(DownloadResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
