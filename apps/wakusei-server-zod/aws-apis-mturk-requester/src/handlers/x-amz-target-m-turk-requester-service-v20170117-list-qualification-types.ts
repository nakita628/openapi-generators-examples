import { os } from '@orpc/server'
import * as z from 'zod'
import { BooleanSchema, ListQualificationTypesResponseSchema, StringSchema } from '../components'

export const postXAmzTargetMTurkRequesterServiceV20170117ListQualificationTypes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationTypes',
    description:
      ' The <code>ListQualificationTypes</code> operation returns a list of Qualification types, filtered by an optional search term. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Query: z
        .intersection(
          StringSchema,
          z
            .any()
            .meta({
              description:
                ' A text query against all of the searchable attributes of Qualification types. ',
            }),
        )
        .exactOptional(),
      MustBeRequestable: z.intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies that only Qualification types that a user can request through the Amazon Mechanical Turk web site, such as by taking a Qualification test, are returned as results of the search. Some Qualification types, such as those assigned automatically by the system, cannot be requested directly by users. If false, all Qualification types, including those managed by the system, are considered. Valid values are True | False. ',
          }),
      ),
      MustBeOwnedByCaller: z
        .intersection(
          BooleanSchema,
          z
            .any()
            .meta({
              description:
                ' Specifies that only Qualification types that the Requester created are returned. If false, the operation returns all Qualification types. ',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListQualificationTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
