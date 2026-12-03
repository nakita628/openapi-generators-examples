import { os } from '@orpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

export const getActionCreateDBSnapshot = os
  .route({
    method: 'GET',
    path: '/#Action=CreateDBSnapshot',
    description:
      'Creates a snapshot of a DB instance. The source DB instance must be in the <code>available</code> or <code>storage-optimization</code> state.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBSnapshotIdentifier: z.string(),
      DBInstanceIdentifier: z.string(),
      Tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSchema, z.any())),
        )
        .meta({
          description:
            'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
        })
        .exactOptional(),
      Action: z.literal('CreateDBSnapshot'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateDBSnapshot = os
  .route({
    method: 'POST',
    path: '/#Action=CreateDBSnapshot',
    description:
      'Creates a snapshot of a DB instance. The source DB instance must be in the <code>available</code> or <code>storage-optimization</code> state.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CreateDBSnapshot'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
