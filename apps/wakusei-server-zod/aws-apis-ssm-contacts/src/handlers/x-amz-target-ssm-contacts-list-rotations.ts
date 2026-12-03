import { os } from '@orpc/server'
import * as z from 'zod'
import { ListRotationsResultSchema, RotationNameSchema } from '../components'

export const postXAmzTargetSSMContactsListRotations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.ListRotations',
    description: 'Retrieves a list of on-call rotations.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      RotationNamePrefix: z
        .intersection(
          RotationNameSchema,
          z
            .any()
            .meta({
              description:
                'A filter to include rotations in list results based on their common prefix. For example, entering prod returns a list of all rotation names that begin with <code>prod</code>, such as <code>production</code> and <code>prod-1</code>.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListRotationsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
