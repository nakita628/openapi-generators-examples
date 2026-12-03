import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DateTimeSchema,
  DoubleSchema,
  ImageDiskContainerSchema,
  ImportImageLicenseConfigurationRequestSchema,
  StringSchema,
  TagSpecificationSchema,
} from '../components'

const t = initTRPC.create()

export const ActionImportImageRouter = t.router({
  getActionImportImage: t.procedure
    .input(
      z.object({
        Architecture: z.string().exactOptional(),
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
        DiskContainer: z.array(z.intersection(ImageDiskContainerSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Encrypted: z.boolean().exactOptional(),
        Hypervisor: z.string().exactOptional(),
        KmsKeyId: z.string().exactOptional(),
        LicenseType: z.string().exactOptional(),
        Platform: z.string().exactOptional(),
        RoleName: z.string().exactOptional(),
        LicenseSpecifications: z
          .array(z.intersection(ImportImageLicenseConfigurationRequestSchema, z.any()))
          .exactOptional(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        UsageOperation: z.string().exactOptional(),
        BootMode: z.enum(['legacy-bios', 'uefi', 'uefi-preferred']).exactOptional(),
        Action: z.literal('ImportImage'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionImportImage: t.procedure
    .input(z.object({ Action: z.literal('ImportImage'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
