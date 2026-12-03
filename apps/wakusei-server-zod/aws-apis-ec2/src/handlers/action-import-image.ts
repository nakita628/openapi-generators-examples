import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DateTimeSchema,
  DoubleSchema,
  ImageDiskContainerSchema,
  ImportImageLicenseConfigurationRequestSchema,
  StringSchema,
  TagSpecificationSchema,
} from '../components'

export const getActionImportImage = os
  .route({
    method: 'GET',
    path: '/#Action=ImportImage',
    description:
      '<note> <p>To import your virtual machines (VMs) with a console-based experience, you can use the <i>Import virtual machine images to Amazon Web Services</i> template in the <a href="https://console.aws.amazon.com/migrationhub/orchestrator">Migration Hub Orchestrator console</a>. For more information, see the <a href="https://docs.aws.amazon.com/migrationhub-orchestrator/latest/userguide/import-vm-images.html"> <i>Migration Hub Orchestrator User Guide</i> </a>.</p> </note> <p>Import single or multi-volume disk images or EBS snapshots into an Amazon Machine Image (AMI).</p> <important> <p>Amazon Web Services VM Import/Export strongly recommends specifying a value for either the <code>--license-type</code> or <code>--usage-operation</code> parameter when you create a new VM Import task. This ensures your operating system is licensed appropriately and your billing is optimized.</p> </important> <p>For more information, see <a href="https://docs.aws.amazon.com/vm-import/latest/userguide/vmimport-image-import.html">Importing a VM as an image using VM Import/Export</a> in the <i>VM Import/Export User Guide</i>.</p>',
    successDescription: 'Success',
  })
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
      DiskContainer: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(ImageDiskContainerSchema, z.any())),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Encrypted: z.stringbool().exactOptional(),
      Hypervisor: z.string().exactOptional(),
      KmsKeyId: z.string().exactOptional(),
      LicenseType: z.string().exactOptional(),
      Platform: z.string().exactOptional(),
      RoleName: z.string().exactOptional(),
      LicenseSpecifications: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(ImportImageLicenseConfigurationRequestSchema, z.any())),
        )
        .exactOptional(),
      TagSpecification: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSpecificationSchema, z.any())),
        )
        .exactOptional(),
      UsageOperation: z.string().exactOptional(),
      BootMode: z.enum(['legacy-bios', 'uefi', 'uefi-preferred']).exactOptional(),
      Action: z.literal('ImportImage'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionImportImage = os
  .route({
    method: 'POST',
    path: '/#Action=ImportImage',
    description:
      '<note> <p>To import your virtual machines (VMs) with a console-based experience, you can use the <i>Import virtual machine images to Amazon Web Services</i> template in the <a href="https://console.aws.amazon.com/migrationhub/orchestrator">Migration Hub Orchestrator console</a>. For more information, see the <a href="https://docs.aws.amazon.com/migrationhub-orchestrator/latest/userguide/import-vm-images.html"> <i>Migration Hub Orchestrator User Guide</i> </a>.</p> </note> <p>Import single or multi-volume disk images or EBS snapshots into an Amazon Machine Image (AMI).</p> <important> <p>Amazon Web Services VM Import/Export strongly recommends specifying a value for either the <code>--license-type</code> or <code>--usage-operation</code> parameter when you create a new VM Import task. This ensures your operating system is licensed appropriately and your billing is optimized.</p> </important> <p>For more information, see <a href="https://docs.aws.amazon.com/vm-import/latest/userguide/vmimport-image-import.html">Importing a VM as an image using VM Import/Export</a> in the <i>VM Import/Export User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('ImportImage'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
