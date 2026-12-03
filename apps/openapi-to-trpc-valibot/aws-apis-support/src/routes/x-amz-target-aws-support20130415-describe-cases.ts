import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          caseIdList: v.intersect([
            CaseIdListSchema,
            v.pipe(
              v.any(),
              v.description(
                'A list of ID numbers of the support cases you want returned. The maximum number of cases is 100.',
              ),
            ),
          ]),
          displayId: v.intersect([
            DisplayIdSchema,
            v.pipe(
              v.any(),
              v.description(
                'The ID displayed for a case in the Amazon Web Services Support Center user interface.',
              ),
            ),
          ]),
          afterTime: v.intersect([
            AfterTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                'The start date for a filtered date search on support case communications. Case communications are available for 12 months after creation.',
              ),
            ),
          ]),
          beforeTime: v.intersect([
            BeforeTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                'The end date for a filtered date search on support case communications. Case communications are available for 12 months after creation.',
              ),
            ),
          ]),
          includeResolvedCases: v.intersect([
            IncludeResolvedCasesSchema,
            v.pipe(
              v.any(),
              v.description(
                "Specifies whether to include resolved support cases in the <code>DescribeCases</code> response. By default, resolved cases aren't included.",
              ),
            ),
          ]),
          language: v.intersect([
            LanguageSchema,
            v.pipe(
              v.any(),
              v.description(
                'The language in which Amazon Web Services Support handles the case. Amazon Web Services Support currently supports English ("en") and Japanese ("ja"). You must specify the ISO 639-1 code for the <code>language</code> parameter if you want support in that language.',
              ),
            ),
          ]),
          includeCommunications: v.intersect([
            IncludeCommunicationsSchema,
            v.pipe(
              v.any(),
              v.description(
                'Specifies whether to include communications in the <code>DescribeCases</code> response. By default, communications are included.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeCasesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
