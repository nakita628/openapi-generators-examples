import { os } from '@orpc/server'
import * as z from 'zod'
import { StringSchema, TagSchema } from '../components'

export const getActionCreateDBSubnetGroup = os
  .route({
    method: 'GET',
    path: '/#Action=CreateDBSubnetGroup',
    description:
      'Creates a new DB subnet group. DB subnet groups must contain at least one subnet in at least two AZs in the Amazon Web Services Region.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBSubnetGroupName: z.string(),
      DBSubnetGroupDescription: z.string(),
      SubnetIds: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      ),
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
      Action: z.literal('CreateDBSubnetGroup'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateDBSubnetGroup = os
  .route({
    method: 'POST',
    path: '/#Action=CreateDBSubnetGroup',
    description:
      'Creates a new DB subnet group. DB subnet groups must contain at least one subnet in at least two AZs in the Amazon Web Services Region.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CreateDBSubnetGroup'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
