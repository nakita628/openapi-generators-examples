import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BooleanSchema, ListQualificationTypesResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117ListQualificationTypesRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117ListQualificationTypes: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
