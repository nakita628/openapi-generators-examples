import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListRotationsResultSchema, RotationNameSchema } from '../components'

export const postXAmzTargetSSMContactsListRotations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.ListRotations',
    description: 'Retrieves a list of on-call rotations.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'RotationNamePrefix?': type(RotationNameSchema).and(
        type('unknown').describe(
          'A filter to include rotations in list results based on their common prefix. For example, entering prod returns a list of all rotation names that begin with <code>prod</code>, such as <code>production</code> and <code>prod-1</code>.',
        ),
      ),
    }),
  )
  .output(ListRotationsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
