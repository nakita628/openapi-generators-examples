import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  CompleteSnapshotResponseSchema,
  GetSnapshotBlockResponseSchema,
  ListChangedBlocksResponseSchema,
  ListSnapshotBlocksResponseSchema,
  PutSnapshotBlockResponseSchema,
  StartSnapshotResponseSchema,
  TagSchema,
} from './components'

export const contract = {
  postSnapshotsCompletionSnapshotIdXAmzChangedBlocksCount: oc
    .route({
      method: 'POST',
      path: '/snapshots/completion/{snapshotId}#x-amz-ChangedBlocksCount',
      description:
        'Seals and completes the snapshot after all of the required blocks of data have been written to it. Completing the snapshot changes the status to <code>completed</code>. You cannot write new blocks to a snapshot after it has been completed.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      v.object({
        snapshotId: v.pipe(
          v.string(),
          v.regex(/^snap-[0-9a-f]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    )
    .output(CompleteSnapshotResponseSchema),
  getSnapshotsSnapshotIdBlocksBlockIndexBlockToken: oc
    .route({
      method: 'GET',
      path: '/snapshots/{snapshotId}/blocks/{blockIndex}#blockToken',
      description: 'Returns the data in a block in an Amazon Elastic Block Store snapshot.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        snapshotId: v.pipe(
          v.string(),
          v.regex(/^snap-[0-9a-f]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        blockIndex: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        blockToken: v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=]+$/), v.maxCodePoints(256)),
      }),
    )
    .output(GetSnapshotBlockResponseSchema),
  getSnapshotsSecondSnapshotIdChangedblocks: oc
    .route({
      method: 'GET',
      path: '/snapshots/{secondSnapshotId}/changedblocks',
      description:
        'Returns information about the blocks that are different between two Amazon Elastic Block Store snapshots of the same volume/snapshot lineage.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        secondSnapshotId: v.pipe(
          v.string(),
          v.regex(/^snap-[0-9a-f]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        firstSnapshotId: v.optional(
          v.pipe(v.string(), v.regex(/^snap-[0-9a-f]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
        ),
        pageToken: v.optional(
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=]+$/), v.maxCodePoints(256)),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 100, maximum: 10000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(100),
            v.maxValue(10000),
          ),
        ),
        startingBlockIndex: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListChangedBlocksResponseSchema),
  getSnapshotsSnapshotIdBlocks: oc
    .route({
      method: 'GET',
      path: '/snapshots/{snapshotId}/blocks',
      description:
        'Returns information about the blocks in an Amazon Elastic Block Store snapshot.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        snapshotId: v.pipe(
          v.string(),
          v.regex(/^snap-[0-9a-f]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        pageToken: v.optional(
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=]+$/), v.maxCodePoints(256)),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 100, maximum: 10000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(100),
            v.maxValue(10000),
          ),
        ),
        startingBlockIndex: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListSnapshotBlocksResponseSchema),
  putSnapshotsSnapshotIdBlocksBlockIndexXAmzDataLengthXAmzChecksumXAmzChecksumAlgorithm: oc
    .route({
      method: 'PUT',
      path: '/snapshots/{snapshotId}/blocks/{blockIndex}#x-amz-Data-Length&x-amz-Checksum&x-amz-Checksum-Algorithm',
      description:
        '<p>Writes a block of data to a snapshot. If the specified block contains data, the existing data is overwritten. The target snapshot must be in the <code>pending</code> state.</p> <p>Data written to a snapshot must be aligned with 512-KiB sectors.</p>',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        snapshotId: v.pipe(
          v.string(),
          v.regex(/^snap-[0-9a-f]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        blockIndex: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        BlockData: v.pipe(
          v.string(),
          v.description(
            '<p>The data to write to the block.</p> <p>The block data is not signed as part of the Signature Version 4 signing process. As a result, you must generate and provide a Base64-encoded SHA256 checksum for the block data using the <b>x-amz-Checksum</b> header. Also, you must specify the checksum algorithm using the <b>x-amz-Checksum-Algorithm</b> header. The checksum that you provide is part of the Signature Version 4 signing process. It is validated against a checksum generated by Amazon EBS to ensure the validity and authenticity of the data. If the checksums do not correspond, the request fails. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-accessing-snapshot.html#ebsapis-using-checksums"> Using checksums with the EBS direct APIs</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
          ),
        ),
      }),
    )
    .output(PutSnapshotBlockResponseSchema),
  postSnapshots: oc
    .route({
      method: 'POST',
      path: '/snapshots',
      description:
        '<p>Creates a new Amazon EBS snapshot. The new snapshot enters the <code>pending</code> state after the request completes. </p> <p>After creating the snapshot, use <a href="https://docs.aws.amazon.com/ebs/latest/APIReference/API_PutSnapshotBlock.html"> PutSnapshotBlock</a> to write blocks of data to the snapshot.</p>',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        VolumeSize: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'The size of the volume, in GiB. The maximum size is <code>65536</code> GiB (64 TiB).',
          ),
        ),
        ParentSnapshotId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^snap-[0-9a-f]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              '<p>The ID of the parent snapshot. If there is no parent snapshot, or if you are creating the first snapshot for an on-premises volume, omit this parameter.</p> <p>You can\'t specify <b>ParentSnapshotId</b> and <b>Encrypted</b> in the same request. If you specify both parameters, the request fails with <code>ValidationException</code>.</p> <p>The encryption status of the snapshot depends on the values that you specify for <b>Encrypted</b>, <b>KmsKeyArn</b>, and <b>ParentSnapshotId</b>, and whether your Amazon Web Services account is enabled for <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#encryption-by-default"> encryption by default</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapis-using-encryption.html"> Using encryption</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <important> <p>If you specify an encrypted parent snapshot, you must have permission to use the KMS key that was used to encrypt the parent snapshot. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapi-permissions.html#ebsapi-kms-permissions"> Permissions to use Key Management Service keys</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </important>',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(v.array(TagSchema), v.description('The tags to apply to the snapshot.')),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\S\s]+$/), v.maxCodePoints(255)),
            v.description('A description for the snapshot.'),
          ),
        ),
        ClientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\S]+$/), v.maxCodePoints(255)),
            v.description(
              '<p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Idempotency ensures that an API request completes only once. With an idempotent request, if the original request completes successfully. The subsequent retries with the same client token return the result from the original successful request and they have no additional effect.</p> <p>If you do not specify a client token, one is automatically generated by the Amazon Web Services SDK.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-direct-api-idempotency.html"> Idempotency for StartSnapshot API</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
            ),
          ),
        ),
        Encrypted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '<p>Indicates whether to encrypt the snapshot.</p> <p>You can\'t specify <b>Encrypted</b> and <b> ParentSnapshotId</b> in the same request. If you specify both parameters, the request fails with <code>ValidationException</code>.</p> <p>The encryption status of the snapshot depends on the values that you specify for <b>Encrypted</b>, <b>KmsKeyArn</b>, and <b>ParentSnapshotId</b>, and whether your Amazon Web Services account is enabled for <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#encryption-by-default"> encryption by default</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapis-using-encryption.html"> Using encryption</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <important> <p>To create an encrypted snapshot, you must have permission to use the KMS key. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapi-permissions.html#ebsapi-kms-permissions"> Permissions to use Key Management Service keys</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </important>',
            ),
          ),
        ),
        KmsKeyArn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/arn:aws[a-z\-]*:kms:.*:[0-9]{12}:key\/.*/),
              v.minCodePoints(1),
              v.maxCodePoints(2048),
            ),
            v.description(
              '<p>The Amazon Resource Name (ARN) of the Key Management Service (KMS) key to be used to encrypt the snapshot.</p> <p>The encryption status of the snapshot depends on the values that you specify for <b>Encrypted</b>, <b>KmsKeyArn</b>, and <b>ParentSnapshotId</b>, and whether your Amazon Web Services account is enabled for <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#encryption-by-default"> encryption by default</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapis-using-encryption.html"> Using encryption</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <important> <p>To create an encrypted snapshot, you must have permission to use the KMS key. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapi-permissions.html#ebsapi-kms-permissions"> Permissions to use Key Management Service keys</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </important>',
            ),
          ),
        ),
        Timeout: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(4320)),
            v.description(
              '<p>The amount of time (in minutes) after which the snapshot is automatically cancelled if:</p> <ul> <li> <p>No blocks are written to the snapshot.</p> </li> <li> <p>The snapshot is not completed after writing the last block of data.</p> </li> </ul> <p>If no value is specified, the timeout defaults to <code>60</code> minutes.</p>',
            ),
          ),
        ),
      }),
    )
    .output(StartSnapshotResponseSchema),
}
