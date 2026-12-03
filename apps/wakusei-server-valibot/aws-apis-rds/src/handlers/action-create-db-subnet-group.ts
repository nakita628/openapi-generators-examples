import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      DBSubnetGroupName: v.string(),
      DBSubnetGroupDescription: v.string(),
      SubnetIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([StringSchema, v.any()])),
      ),
      Tags: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([TagSchema, v.any()])),
          ),
          v.description(
            'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          ),
        ),
      ),
      Action: v.literal('CreateDBSubnetGroup'),
      Version: v.literal('2014-10-31'),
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
  .input(v.object({ Action: v.literal('CreateDBSubnetGroup'), Version: v.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
