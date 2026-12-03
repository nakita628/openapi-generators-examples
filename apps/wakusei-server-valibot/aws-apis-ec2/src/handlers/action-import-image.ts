import { os } from '@orpc/server'
import * as v from 'valibot'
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
      DiskContainer: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([ImageDiskContainerSchema, v.any()])),
        ),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Encrypted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Hypervisor: v.optional(v.string()),
      KmsKeyId: v.optional(v.string()),
      LicenseType: v.optional(v.string()),
      Platform: v.optional(v.string()),
      RoleName: v.optional(v.string()),
      LicenseSpecifications: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([ImportImageLicenseConfigurationRequestSchema, v.any()])),
        ),
      ),
      TagSpecification: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSpecificationSchema, v.any()])),
        ),
      ),
      UsageOperation: v.optional(v.string()),
      BootMode: v.optional(v.picklist(['legacy-bios', 'uefi', 'uefi-preferred'])),
      Action: v.literal('ImportImage'),
      Version: v.literal('2016-11-15'),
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
  .input(v.object({ Action: v.literal('ImportImage'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
