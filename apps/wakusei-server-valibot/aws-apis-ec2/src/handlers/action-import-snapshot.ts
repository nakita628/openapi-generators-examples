import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DateTimeSchema,
  DoubleSchema,
  StringSchema,
  TagSpecificationSchema,
  UserBucketSchema,
} from '../components'

export const getActionImportSnapshot = os
  .route({
    method: 'GET',
    path: '/#Action=ImportSnapshot',
    description:
      '<p>Imports a disk into an EBS snapshot.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vm-import/latest/userguide/vmimport-import-snapshot.html">Importing a disk as a snapshot using VM Import/Export</a> in the <i>VM Import/Export User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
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
          v.partial(
            v.object({
              Description: v.intersect([
                StringSchema,
                v.pipe(v.any(), v.description('The description of the disk image being imported.')),
              ]),
              Format: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The format of the disk image being imported.</p> <p>Valid values: <code>VHD</code> | <code>VMDK</code> | <code>RAW</code> </p>',
                  ),
                ),
              ]),
              Url: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The URL to the Amazon S3-based disk image being imported. It can either be a https URL (https://..) or an Amazon S3 URL (s3://..).',
                  ),
                ),
              ]),
              UserBucket: v.intersect([
                UserBucketSchema,
                v.pipe(v.any(), v.description('The Amazon S3 bucket for the disk image.')),
              ]),
            }),
          ),
          v.description('The disk container object for the import snapshot request.'),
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
      KmsKeyId: v.optional(v.string()),
      RoleName: v.optional(v.string()),
      TagSpecification: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSpecificationSchema, v.any()])),
        ),
      ),
      Action: v.literal('ImportSnapshot'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionImportSnapshot = os
  .route({
    method: 'POST',
    path: '/#Action=ImportSnapshot',
    description:
      '<p>Imports a disk into an EBS snapshot.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vm-import/latest/userguide/vmimport-import-snapshot.html">Importing a disk as a snapshot using VM Import/Export</a> in the <i>VM Import/Export User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('ImportSnapshot'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
