import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListRotationsResultSchema, RotationNameSchema } from '../components'

export const postXAmzTargetSSMContactsListRotations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.ListRotations',
    description: 'Retrieves a list of on-call rotations.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      RotationNamePrefix: v.optional(
        v.intersect([
          RotationNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter to include rotations in list results based on their common prefix. For example, entering prod returns a list of all rotation names that begin with <code>prod</code>, such as <code>production</code> and <code>prod-1</code>.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListRotationsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
