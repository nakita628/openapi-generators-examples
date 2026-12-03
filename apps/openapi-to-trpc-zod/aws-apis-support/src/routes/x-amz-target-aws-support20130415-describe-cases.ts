import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AfterTimeSchema,
  BeforeTimeSchema,
  CaseIdListSchema,
  DescribeCasesResponseSchema,
  DisplayIdSchema,
  IncludeCommunicationsSchema,
  IncludeResolvedCasesSchema,
  LanguageSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSupport20130415DescribeCasesRouter = t.router({
  postXAmzTargetAWSSupport20130415DescribeCases: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        caseIdList: z
          .intersection(
            CaseIdListSchema,
            z
              .any()
              .meta({
                description:
                  'A list of ID numbers of the support cases you want returned. The maximum number of cases is 100.',
              }),
          )
          .exactOptional(),
        displayId: z
          .intersection(
            DisplayIdSchema,
            z
              .any()
              .meta({
                description:
                  'The ID displayed for a case in the Amazon Web Services Support Center user interface.',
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
        includeResolvedCases: z
          .intersection(
            IncludeResolvedCasesSchema,
            z
              .any()
              .meta({
                description:
                  "Specifies whether to include resolved support cases in the <code>DescribeCases</code> response. By default, resolved cases aren't included.",
              }),
          )
          .exactOptional(),
        language: z
          .intersection(
            LanguageSchema,
            z
              .any()
              .meta({
                description:
                  'The language in which Amazon Web Services Support handles the case. Amazon Web Services Support currently supports English ("en") and Japanese ("ja"). You must specify the ISO 639-1 code for the <code>language</code> parameter if you want support in that language.',
              }),
          )
          .exactOptional(),
        includeCommunications: z
          .intersection(
            IncludeCommunicationsSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies whether to include communications in the <code>DescribeCases</code> response. By default, communications are included.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeCasesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
