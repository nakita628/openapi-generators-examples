import { os } from '@orpc/server'
import * as v from 'valibot'
import { TagSchema } from '../components'

export const getActionCreateSnapshotCopyGrant = os
  .route({
    method: 'GET',
    path: '/#Action=CreateSnapshotCopyGrant',
    description:
      '<p>Creates a snapshot copy grant that permits Amazon Redshift to use an encrypted symmetric key from Key Management Service (KMS) to encrypt copied snapshots in a destination region.</p> <p> For more information about managing snapshot copy grants, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-db-encryption.html">Amazon Redshift Database Encryption</a> in the <i>Amazon Redshift Cluster Management Guide</i>. </p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      SnapshotCopyGrantName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      KmsKeyId: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      Tags: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSchema, v.any()])),
        ),
      ),
      Action: v.literal('CreateSnapshotCopyGrant'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateSnapshotCopyGrant = os
  .route({
    method: 'POST',
    path: '/#Action=CreateSnapshotCopyGrant',
    description:
      '<p>Creates a snapshot copy grant that permits Amazon Redshift to use an encrypted symmetric key from Key Management Service (KMS) to encrypt copied snapshots in a destination region.</p> <p> For more information about managing snapshot copy grants, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-db-encryption.html">Amazon Redshift Database Encryption</a> in the <i>Amazon Redshift Cluster Management Guide</i>. </p>',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('CreateSnapshotCopyGrant'), Version: v.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
