import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AfterTimeSchema,
  BeforeTimeSchema,
  CaseIdSchema,
  DescribeCommunicationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSupport20130415DescribeCommunicationsRouter = t.router({
  postXAmzTargetAWSSupport20130415DescribeCommunications: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        caseId: v.intersect([
          CaseIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The support case ID requested or returned in the call. The case ID is an alphanumeric string formatted as shown in this example: case-<i>12345678910-2013-c4c1d2bf33c5cf47</i> ',
            ),
          ),
        ]),
        beforeTime: v.optional(
          v.intersect([
            BeforeTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                'The end date for a filtered date search on support case communications. Case communications are available for 12 months after creation.',
              ),
            ),
          ]),
        ),
        afterTime: v.optional(
          v.intersect([
            AfterTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                'The start date for a filtered date search on support case communications. Case communications are available for 12 months after creation.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(DescribeCommunicationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
