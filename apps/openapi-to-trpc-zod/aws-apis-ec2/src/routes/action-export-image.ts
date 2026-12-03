import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionExportImageRouter = t.router({
  getActionExportImage: t.procedure
    .input(
      z.object({
        ClientToken: z.string().exactOptional(),
        Description: z.string().exactOptional(),
        DiskImageFormat: z.enum(['VMDK', 'RAW', 'VHD']),
        DryRun: z.boolean().exactOptional(),
        ImageId: z.string(),
        S3ExportLocation: z
          .object({
            S3Bucket: z.intersection(
              StringSchema,
              z.any().meta({ description: 'The destination Amazon S3 bucket.' }),
            ),
            S3Prefix: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The prefix (logical hierarchy) in the bucket.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes the destination for an export image task.' }),
        RoleName: z.string().exactOptional(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        Action: z.literal('ExportImage'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionExportImage: t.procedure
    .input(z.object({ Action: z.literal('ExportImage'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
