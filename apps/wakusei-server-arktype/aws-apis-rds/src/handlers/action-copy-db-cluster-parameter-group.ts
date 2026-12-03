import { os } from '@orpc/server'
import { type } from 'arktype'
import { TagSchema } from '../components'

export const getActionCopyDBClusterParameterGroup = os
  .route({
    method: 'GET',
    path: '/#Action=CopyDBClusterParameterGroup',
    description: 'Copies the specified DB cluster parameter group.',
    successDescription: 'Success',
  })
  .input(
    type({
      SourceDBClusterParameterGroupIdentifier: type('string'),
      TargetDBClusterParameterGroupIdentifier: type('string'),
      TargetDBClusterParameterGroupDescription: type('string'),
      'Tags?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        )
        .describe(
          'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
        ),
      Action: type("'CopyDBClusterParameterGroup'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCopyDBClusterParameterGroup = os
  .route({
    method: 'POST',
    path: '/#Action=CopyDBClusterParameterGroup',
    description: 'Copies the specified DB cluster parameter group.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'CopyDBClusterParameterGroup'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
