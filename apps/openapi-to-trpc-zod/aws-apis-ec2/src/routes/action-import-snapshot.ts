import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DateTimeSchema,
  DoubleSchema,
  StringSchema,
  TagSpecificationSchema,
  UserBucketSchema,
} from '../components'

const t = initTRPC.create()

export const ActionImportSnapshotRouter = t.router({
  getActionImportSnapshot: t.procedure
    .input(
      z.object({
        ClientData: z
          .object({
            Comment: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'A user-defined comment about the disk upload.' }),
              )
              .exactOptional(),
            UploadEnd: z
              .intersection(
                DateTimeSchema,
                z.any().meta({ description: 'The time that the disk upload ends.' }),
              )
              .exactOptional(),
            UploadSize: z
              .intersection(
                DoubleSchema,
                z.any().meta({ description: 'The size of the uploaded disk image, in GiB.' }),
              )
              .exactOptional(),
            UploadStart: z
              .intersection(
                DateTimeSchema,
                z.any().meta({ description: 'The time that the disk upload starts.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes the client-specific data.' })
          .exactOptional(),
        ClientToken: z.string().exactOptional(),
        Description: z.string().exactOptional(),
        DiskContainer: z
          .object({
            Description: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The description of the disk image being imported.' }),
              )
              .exactOptional(),
            Format: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The format of the disk image being imported.</p> <p>Valid values: <code>VHD</code> | <code>VMDK</code> | <code>RAW</code> </p>',
                  }),
              )
              .exactOptional(),
            Url: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The URL to the Amazon S3-based disk image being imported. It can either be a https URL (https://..) or an Amazon S3 URL (s3://..).',
                  }),
              )
              .exactOptional(),
            UserBucket: z
              .intersection(
                UserBucketSchema,
                z.any().meta({ description: 'The Amazon S3 bucket for the disk image.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The disk container object for the import snapshot request.' })
          .exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Encrypted: z.boolean().exactOptional(),
        KmsKeyId: z.string().exactOptional(),
        RoleName: z.string().exactOptional(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        Action: z.literal('ImportSnapshot'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionImportSnapshot: t.procedure
    .input(z.object({ Action: z.literal('ImportSnapshot'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
