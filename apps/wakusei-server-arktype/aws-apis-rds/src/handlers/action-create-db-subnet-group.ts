import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      DBSubnetGroupName: type('string'),
      DBSubnetGroupDescription: type('string'),
      SubnetIds: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'Tags?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        )
        .describe(
          'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
        ),
      Action: type("'CreateDBSubnetGroup'"),
      Version: type("'2014-10-31'"),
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
  .input(type({ Action: type("'CreateDBSubnetGroup'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
