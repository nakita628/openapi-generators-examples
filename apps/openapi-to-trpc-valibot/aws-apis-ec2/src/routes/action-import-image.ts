import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        Architecture: v.optional(v.string()),
        ClientData: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Comment: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('A user-defined comment about the disk upload.')),
                ]),
                UploadEnd: v.intersect([
                  DateTimeSchema,
                  v.pipe(v.any(), v.description('The time that the disk upload ends.')),
                ]),
                UploadSize: v.intersect([
                  DoubleSchema,
                  v.pipe(v.any(), v.description('The size of the uploaded disk image, in GiB.')),
                ]),
                UploadStart: v.intersect([
                  DateTimeSchema,
                  v.pipe(v.any(), v.description('The time that the disk upload starts.')),
                ]),
              }),
            ),
            v.description('Describes the client-specific data.'),
          ),
        ),
        ClientToken: v.optional(v.string()),
        Description: v.optional(v.string()),
        DiskContainer: v.optional(v.array(v.intersect([ImageDiskContainerSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        Encrypted: v.optional(v.boolean()),
        Hypervisor: v.optional(v.string()),
        KmsKeyId: v.optional(v.string()),
        LicenseType: v.optional(v.string()),
        Platform: v.optional(v.string()),
        RoleName: v.optional(v.string()),
        LicenseSpecifications: v.optional(
          v.array(v.intersect([ImportImageLicenseConfigurationRequestSchema, v.any()])),
        ),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        UsageOperation: v.optional(v.string()),
        BootMode: v.optional(v.picklist(['legacy-bios', 'uefi', 'uefi-preferred'])),
        Action: v.literal('ImportImage'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionImportImage: t.procedure
    .input(v.object({ Action: v.literal('ImportImage'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
