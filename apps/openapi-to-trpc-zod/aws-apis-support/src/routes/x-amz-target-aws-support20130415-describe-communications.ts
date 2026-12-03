import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        caseId: z.intersection(
          CaseIdSchema,
          z
            .any()
            .meta({
              description:
                'The support case ID requested or returned in the call. The case ID is an alphanumeric string formatted as shown in this example: case-<i>12345678910-2013-c4c1d2bf33c5cf47</i> ',
            }),
        ),
        beforeTime: z
          .intersection(
            BeforeTimeSchema,
            z
              .any()
              .meta({
                description:
                  'The end date for a filtered date search on support case communications. Case communications are available for 12 months after creation.',
              }),
          )
          .exactOptional(),
        afterTime: z
          .intersection(
            AfterTimeSchema,
            z
              .any()
              .meta({
                description:
                  'The start date for a filtered date search on support case communications. Case communications are available for 12 months after creation.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeCommunicationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
