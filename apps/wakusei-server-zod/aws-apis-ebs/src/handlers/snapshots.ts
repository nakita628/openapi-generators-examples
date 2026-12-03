import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CompleteSnapshotResponseSchema,
  GetSnapshotBlockResponseSchema,
  ListChangedBlocksResponseSchema,
  ListSnapshotBlocksResponseSchema,
  PutSnapshotBlockResponseSchema,
  StartSnapshotResponseSchema,
  TagSchema,
} from '../components'

export const postSnapshotsCompletionSnapshotIdXAmzChangedBlocksCount = os
  .route({
    method: 'POST',
    path: '/snapshots/completion/{snapshotId}#x-amz-ChangedBlocksCount',
    description:
      'Seals and completes the snapshot after all of the required blocks of data have been written to it. Completing the snapshot changes the status to <code>completed</code>. You cannot write new blocks to a snapshot after it has been completed.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    z.object({
      snapshotId: z
        .string()
        .regex(/^snap-[0-9a-f]+$/)
        .min(1)
        .max(64),
    }),
  )
  .output(CompleteSnapshotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSnapshotsSnapshotIdBlocksBlockIndexBlockToken = os
  .route({
    method: 'GET',
    path: '/snapshots/{snapshotId}/blocks/{blockIndex}#blockToken',
    description: 'Returns the data in a block in an Amazon Elastic Block Store snapshot.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      snapshotId: z
        .string()
        .regex(/^snap-[0-9a-f]+$/)
        .min(1)
        .max(64),
      blockIndex: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      ),
      blockToken: z
        .string()
        .regex(/^[A-Za-z0-9+\/=]+$/)
        .max(256),
    }),
  )
  .output(GetSnapshotBlockResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSnapshotsSecondSnapshotIdChangedblocks = os
  .route({
    method: 'GET',
    path: '/snapshots/{secondSnapshotId}/changedblocks',
    description:
      'Returns information about the blocks that are different between two Amazon Elastic Block Store snapshots of the same volume/snapshot lineage.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      secondSnapshotId: z
        .string()
        .regex(/^snap-[0-9a-f]+$/)
        .min(1)
        .max(64),
      firstSnapshotId: z
        .string()
        .regex(/^snap-[0-9a-f]+$/)
        .min(1)
        .max(64)
        .exactOptional(),
      pageToken: z
        .string()
        .regex(/^[A-Za-z0-9+\/=]+$/)
        .max(256)
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(100).max(10000),
        )
        .exactOptional(),
      startingBlockIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListChangedBlocksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSnapshotsSnapshotIdBlocks = os
  .route({
    method: 'GET',
    path: '/snapshots/{snapshotId}/blocks',
    description: 'Returns information about the blocks in an Amazon Elastic Block Store snapshot.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      snapshotId: z
        .string()
        .regex(/^snap-[0-9a-f]+$/)
        .min(1)
        .max(64),
      pageToken: z
        .string()
        .regex(/^[A-Za-z0-9+\/=]+$/)
        .max(256)
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(100).max(10000),
        )
        .exactOptional(),
      startingBlockIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListSnapshotBlocksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSnapshotsSnapshotIdBlocksBlockIndexXAmzDataLengthXAmzChecksumXAmzChecksumAlgorithm =
  os
    .route({
      method: 'PUT',
      path: '/snapshots/{snapshotId}/blocks/{blockIndex}#x-amz-Data-Length&x-amz-Checksum&x-amz-Checksum-Algorithm',
      description:
        '<p>Writes a block of data to a snapshot. If the specified block contains data, the existing data is overwritten. The target snapshot must be in the <code>pending</code> state.</p> <p>Data written to a snapshot must be aligned with 512-KiB sectors.</p>',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      z.object({
        snapshotId: z
          .string()
          .regex(/^snap-[0-9a-f]+$/)
          .min(1)
          .max(64),
        blockIndex: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
        BlockData: z
          .string()
          .meta({
            description:
              '<p>The data to write to the block.</p> <p>The block data is not signed as part of the Signature Version 4 signing process. As a result, you must generate and provide a Base64-encoded SHA256 checksum for the block data using the <b>x-amz-Checksum</b> header. Also, you must specify the checksum algorithm using the <b>x-amz-Checksum-Algorithm</b> header. The checksum that you provide is part of the Signature Version 4 signing process. It is validated against a checksum generated by Amazon EBS to ensure the validity and authenticity of the data. If the checksums do not correspond, the request fails. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-accessing-snapshot.html#ebsapis-using-checksums"> Using checksums with the EBS direct APIs</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
          }),
      }),
    )
    .output(PutSnapshotBlockResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSnapshots = os
  .route({
    method: 'POST',
    path: '/snapshots',
    description:
      '<p>Creates a new Amazon EBS snapshot. The new snapshot enters the <code>pending</code> state after the request completes. </p> <p>After creating the snapshot, use <a href="https://docs.aws.amazon.com/ebs/latest/APIReference/API_PutSnapshotBlock.html"> PutSnapshotBlock</a> to write blocks of data to the snapshot.</p>',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    z.object({
      VolumeSize: z
        .int()
        .min(1)
        .meta({
          description:
            'The size of the volume, in GiB. The maximum size is <code>65536</code> GiB (64 TiB).',
        }),
      ParentSnapshotId: z
        .string()
        .regex(/^snap-[0-9a-f]+$/)
        .min(1)
        .max(64)
        .meta({
          description:
            '<p>The ID of the parent snapshot. If there is no parent snapshot, or if you are creating the first snapshot for an on-premises volume, omit this parameter.</p> <p>You can\'t specify <b>ParentSnapshotId</b> and <b>Encrypted</b> in the same request. If you specify both parameters, the request fails with <code>ValidationException</code>.</p> <p>The encryption status of the snapshot depends on the values that you specify for <b>Encrypted</b>, <b>KmsKeyArn</b>, and <b>ParentSnapshotId</b>, and whether your Amazon Web Services account is enabled for <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#encryption-by-default"> encryption by default</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapis-using-encryption.html"> Using encryption</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <important> <p>If you specify an encrypted parent snapshot, you must have permission to use the KMS key that was used to encrypt the parent snapshot. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapi-permissions.html#ebsapi-kms-permissions"> Permissions to use Key Management Service keys</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </important>',
        })
        .exactOptional(),
      Tags: z
        .array(TagSchema)
        .meta({ description: 'The tags to apply to the snapshot.' })
        .exactOptional(),
      Description: z
        .string()
        .regex(/^[\S\s]+$/)
        .max(255)
        .meta({ description: 'A description for the snapshot.' })
        .exactOptional(),
      ClientToken: z
        .string()
        .regex(/^[\S]+$/)
        .max(255)
        .meta({
          description:
            '<p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Idempotency ensures that an API request completes only once. With an idempotent request, if the original request completes successfully. The subsequent retries with the same client token return the result from the original successful request and they have no additional effect.</p> <p>If you do not specify a client token, one is automatically generated by the Amazon Web Services SDK.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-direct-api-idempotency.html"> Idempotency for StartSnapshot API</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
        })
        .exactOptional(),
      Encrypted: z
        .boolean()
        .meta({
          description:
            '<p>Indicates whether to encrypt the snapshot.</p> <p>You can\'t specify <b>Encrypted</b> and <b> ParentSnapshotId</b> in the same request. If you specify both parameters, the request fails with <code>ValidationException</code>.</p> <p>The encryption status of the snapshot depends on the values that you specify for <b>Encrypted</b>, <b>KmsKeyArn</b>, and <b>ParentSnapshotId</b>, and whether your Amazon Web Services account is enabled for <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#encryption-by-default"> encryption by default</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapis-using-encryption.html"> Using encryption</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <important> <p>To create an encrypted snapshot, you must have permission to use the KMS key. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapi-permissions.html#ebsapi-kms-permissions"> Permissions to use Key Management Service keys</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </important>',
        })
        .exactOptional(),
      KmsKeyArn: z
        .string()
        .regex(/arn:aws[a-z\-]*:kms:.*:[0-9]{12}:key\/.*/)
        .min(1)
        .max(2048)
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the Key Management Service (KMS) key to be used to encrypt the snapshot.</p> <p>The encryption status of the snapshot depends on the values that you specify for <b>Encrypted</b>, <b>KmsKeyArn</b>, and <b>ParentSnapshotId</b>, and whether your Amazon Web Services account is enabled for <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#encryption-by-default"> encryption by default</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapis-using-encryption.html"> Using encryption</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <important> <p>To create an encrypted snapshot, you must have permission to use the KMS key. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapi-permissions.html#ebsapi-kms-permissions"> Permissions to use Key Management Service keys</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </important>',
        })
        .exactOptional(),
      Timeout: z
        .int()
        .min(10)
        .max(4320)
        .meta({
          description:
            '<p>The amount of time (in minutes) after which the snapshot is automatically cancelled if:</p> <ul> <li> <p>No blocks are written to the snapshot.</p> </li> <li> <p>The snapshot is not completed after writing the last block of data.</p> </li> </ul> <p>If no value is specified, the timeout defaults to <code>60</code> minutes.</p>',
        })
        .exactOptional(),
    }),
  )
  .output(StartSnapshotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
