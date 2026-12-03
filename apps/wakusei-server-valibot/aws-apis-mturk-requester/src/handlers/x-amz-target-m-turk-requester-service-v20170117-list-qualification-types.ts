import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Query: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              ' A text query against all of the searchable attributes of Qualification types. ',
            ),
          ),
        ]),
      ),
      MustBeRequestable: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies that only Qualification types that a user can request through the Amazon Mechanical Turk web site, such as by taking a Qualification test, are returned as results of the search. Some Qualification types, such as those assigned automatically by the system, cannot be requested directly by users. If false, all Qualification types, including those managed by the system, are considered. Valid values are True | False. ',
          ),
        ),
      ]),
      MustBeOwnedByCaller: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Specifies that only Qualification types that the Requester created are returned. If false, the operation returns all Qualification types. ',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListQualificationTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
