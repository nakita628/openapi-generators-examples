import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const postXAmzTargetAWSSupport20130415DescribeCases = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSSupport_20130415.DescribeCases',
    description:
      '<p>Returns a list of cases that you specify by passing one or more case IDs. You can use the <code>afterTime</code> and <code>beforeTime</code> parameters to filter the cases by date. You can set values for the <code>includeResolvedCases</code> and <code>includeCommunications</code> parameters to specify how much information to return.</p> <p>The response returns the following in JSON format:</p> <ul> <li> <p>One or more <a href="https://docs.aws.amazon.com/awssupport/latest/APIReference/API_CaseDetails.html">CaseDetails</a> data types.</p> </li> <li> <p>One or more <code>nextToken</code> values, which specify where to paginate the returned records represented by the <code>CaseDetails</code> objects.</p> </li> </ul> <p>Case data is available for 12 months after creation. If a case was created more than 12 months ago, a request might return an error.</p> <note> <ul> <li> <p>You must have a Business, Enterprise On-Ramp, or Enterprise Support plan to use the Amazon Web Services Support API. </p> </li> <li> <p>If you call the Amazon Web Services Support API from an account that doesn\'t have a Business, Enterprise On-Ramp, or Enterprise Support plan, the <code>SubscriptionRequiredException</code> error message appears. For information about changing your support plan, see <a href="http://aws.amazon.com/premiumsupport/">Amazon Web Services Support</a>.</p> </li> </ul> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'caseIdList?': type(CaseIdListSchema).and(
        type('unknown').describe(
          'A list of ID numbers of the support cases you want returned. The maximum number of cases is 100.',
        ),
      ),
      'displayId?': type(DisplayIdSchema).and(
        type('unknown').describe(
          'The ID displayed for a case in the Amazon Web Services Support Center user interface.',
        ),
      ),
      'afterTime?': type(AfterTimeSchema).and(
        type('unknown').describe(
          'The start date for a filtered date search on support case communications. Case communications are available for 12 months after creation.',
        ),
      ),
      'beforeTime?': type(BeforeTimeSchema).and(
        type('unknown').describe(
          'The end date for a filtered date search on support case communications. Case communications are available for 12 months after creation.',
        ),
      ),
      'includeResolvedCases?': type(IncludeResolvedCasesSchema).and(
        type('unknown').describe(
          "Specifies whether to include resolved support cases in the <code>DescribeCases</code> response. By default, resolved cases aren't included.",
        ),
      ),
      'language?': type(LanguageSchema).and(
        type('unknown').describe(
          'The language in which Amazon Web Services Support handles the case. Amazon Web Services Support currently supports English ("en") and Japanese ("ja"). You must specify the ISO 639-1 code for the <code>language</code> parameter if you want support in that language.',
        ),
      ),
      'includeCommunications?': type(IncludeCommunicationsSchema).and(
        type('unknown').describe(
          'Specifies whether to include communications in the <code>DescribeCases</code> response. By default, communications are included.',
        ),
      ),
    }),
  )
  .output(DescribeCasesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
