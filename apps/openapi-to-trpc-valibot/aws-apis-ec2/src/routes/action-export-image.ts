import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionExportImageRouter = t.router({
  getActionExportImage: t.procedure
    .input(
      v.object({
        ClientToken: v.optional(v.string()),
        Description: v.optional(v.string()),
        DiskImageFormat: v.picklist(['VMDK', 'RAW', 'VHD']),
        DryRun: v.optional(v.boolean()),
        ImageId: v.string(),
        S3ExportLocation: v.pipe(
          v.object({
            S3Bucket: v.intersect([
              StringSchema,
              v.pipe(v.any(), v.description('The destination Amazon S3 bucket.')),
            ]),
            S3Prefix: v.optional(
              v.intersect([
                StringSchema,
                v.pipe(v.any(), v.description('The prefix (logical hierarchy) in the bucket.')),
              ]),
            ),
          }),
          v.description('Describes the destination for an export image task.'),
        ),
        RoleName: v.optional(v.string()),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        Action: v.literal('ExportImage'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionExportImage: t.procedure
    .input(v.object({ Action: v.literal('ExportImage'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
