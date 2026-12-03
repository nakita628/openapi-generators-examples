import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'ClientData?': type({
        'Comment?': type(StringSchema).and(
          type('unknown').describe('A user-defined comment about the disk upload.'),
        ),
        'UploadEnd?': type(DateTimeSchema).and(
          type('unknown').describe('The time that the disk upload ends.'),
        ),
        'UploadSize?': type(DoubleSchema).and(
          type('unknown').describe('The size of the uploaded disk image, in GiB.'),
        ),
        'UploadStart?': type(DateTimeSchema).and(
          type('unknown').describe('The time that the disk upload starts.'),
        ),
      }).describe('Describes the client-specific data.'),
      'ClientToken?': type('string'),
      'Description?': type('string'),
      'DiskContainer?': type({
        'Description?': type(StringSchema).and(
          type('unknown').describe('The description of the disk image being imported.'),
        ),
        'Format?': type(StringSchema).and(
          type('unknown').describe(
            '<p>The format of the disk image being imported.</p> <p>Valid values: <code>VHD</code> | <code>VMDK</code> | <code>RAW</code> </p>',
          ),
        ),
        'Url?': type(StringSchema).and(
          type('unknown').describe(
            'The URL to the Amazon S3-based disk image being imported. It can either be a https URL (https://..) or an Amazon S3 URL (s3://..).',
          ),
        ),
        'UserBucket?': type(UserBucketSchema).and(
          type('unknown').describe('The Amazon S3 bucket for the disk image.'),
        ),
      }).describe('The disk container object for the import snapshot request.'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'Encrypted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'KmsKeyId?': type('string'),
      'RoleName?': type('string'),
      'TagSpecification?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSpecificationSchema).and('unknown')).array(),
      ),
      Action: type("'ImportSnapshot'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'ImportSnapshot'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
