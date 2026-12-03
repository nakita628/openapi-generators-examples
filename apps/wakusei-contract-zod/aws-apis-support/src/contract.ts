import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AddAttachmentsToSetRequestSchema,
  AddAttachmentsToSetResponseSchema,
  AddCommunicationToCaseRequestSchema,
  AddCommunicationToCaseResponseSchema,
  AfterTimeSchema,
  BeforeTimeSchema,
  CaseIdListSchema,
  CaseIdSchema,
  CreateCaseRequestSchema,
  CreateCaseResponseSchema,
  DescribeAttachmentRequestSchema,
  DescribeAttachmentResponseSchema,
  DescribeCasesResponseSchema,
  DescribeCommunicationsResponseSchema,
  DescribeServicesRequestSchema,
  DescribeServicesResponseSchema,
  DescribeSeverityLevelsRequestSchema,
  DescribeSeverityLevelsResponseSchema,
  DescribeTrustedAdvisorCheckRefreshStatusesRequestSchema,
  DescribeTrustedAdvisorCheckRefreshStatusesResponseSchema,
  DescribeTrustedAdvisorCheckResultRequestSchema,
  DescribeTrustedAdvisorCheckResultResponseSchema,
  DescribeTrustedAdvisorCheckSummariesRequestSchema,
  DescribeTrustedAdvisorCheckSummariesResponseSchema,
  DescribeTrustedAdvisorChecksRequestSchema,
  DescribeTrustedAdvisorChecksResponseSchema,
  DisplayIdSchema,
  IncludeCommunicationsSchema,
  IncludeResolvedCasesSchema,
  LanguageSchema,
  RefreshTrustedAdvisorCheckRequestSchema,
  RefreshTrustedAdvisorCheckResponseSchema,
  ResolveCaseRequestSchema,
  ResolveCaseResponseSchema,
} from './components'

export const contract = {
  postXAmzTargetAWSSupport20130415AddAttachmentsToSet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSSupport_20130415.AddAttachmentsToSet',
      description:
        '<p>Adds one or more attachments to an attachment set. </p> <p>An attachment set is a temporary container for attachments that you add to a case or case communication. The set is available for 1 hour after it\'s created. The <code>expiryTime</code> returned in the response is when the set expires. </p> <note> <ul> <li> <p>You must have a Business, Enterprise On-Ramp, or Enterprise Support plan to use the Amazon Web Services Support API. </p> </li> <li> <p>If you call the Amazon Web Services Support API from an account that doesn\'t have a Business, Enterprise On-Ramp, or Enterprise Support plan, the <code>SubscriptionRequiredException</code> error message appears. For information about changing your support plan, see <a href="http://aws.amazon.com/premiumsupport/">Amazon Web Services Support</a>.</p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(AddAttachmentsToSetRequestSchema)
    .output(AddAttachmentsToSetResponseSchema),
  postXAmzTargetAWSSupport20130415AddCommunicationToCase: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSSupport_20130415.AddCommunicationToCase',
      description:
        '<p>Adds additional customer communication to an Amazon Web Services Support case. Use the <code>caseId</code> parameter to identify the case to which to add communication. You can list a set of email addresses to copy on the communication by using the <code>ccEmailAddresses</code> parameter. The <code>communicationBody</code> value contains the text of the communication.</p> <note> <ul> <li> <p>You must have a Business, Enterprise On-Ramp, or Enterprise Support plan to use the Amazon Web Services Support API. </p> </li> <li> <p>If you call the Amazon Web Services Support API from an account that doesn\'t have a Business, Enterprise On-Ramp, or Enterprise Support plan, the <code>SubscriptionRequiredException</code> error message appears. For information about changing your support plan, see <a href="http://aws.amazon.com/premiumsupport/">Amazon Web Services Support</a>.</p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(AddCommunicationToCaseRequestSchema)
    .output(AddCommunicationToCaseResponseSchema),
  postXAmzTargetAWSSupport20130415CreateCase: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSSupport_20130415.CreateCase',
      description:
        '<p>Creates a case in the Amazon Web Services Support Center. This operation is similar to how you create a case in the Amazon Web Services Support Center <a href="https://console.aws.amazon.com/support/home#/case/create">Create Case</a> page.</p> <p>The Amazon Web Services Support API doesn\'t support requesting service limit increases. You can submit a service limit increase in the following ways: </p> <ul> <li> <p>Submit a request from the Amazon Web Services Support Center <a href="https://console.aws.amazon.com/support/home#/case/create">Create Case</a> page.</p> </li> <li> <p>Use the Service Quotas <a href="https://docs.aws.amazon.com/servicequotas/2019-06-24/apireference/API_RequestServiceQuotaIncrease.html">RequestServiceQuotaIncrease</a> operation.</p> </li> </ul> <p>A successful <code>CreateCase</code> request returns an Amazon Web Services Support case number. You can use the <a>DescribeCases</a> operation and specify the case number to get existing Amazon Web Services Support cases. After you create a case, use the <a>AddCommunicationToCase</a> operation to add additional communication or attachments to an existing case.</p> <p>The <code>caseId</code> is separate from the <code>displayId</code> that appears in the <a href="https://console.aws.amazon.com/support">Amazon Web Services Support Center</a>. Use the <a>DescribeCases</a> operation to get the <code>displayId</code>.</p> <note> <ul> <li> <p>You must have a Business, Enterprise On-Ramp, or Enterprise Support plan to use the Amazon Web Services Support API. </p> </li> <li> <p>If you call the Amazon Web Services Support API from an account that doesn\'t have a Business, Enterprise On-Ramp, or Enterprise Support plan, the <code>SubscriptionRequiredException</code> error message appears. For information about changing your support plan, see <a href="http://aws.amazon.com/premiumsupport/">Amazon Web Services Support</a>.</p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(CreateCaseRequestSchema)
    .output(CreateCaseResponseSchema),
  postXAmzTargetAWSSupport20130415DescribeAttachment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSSupport_20130415.DescribeAttachment',
      description:
        '<p>Returns the attachment that has the specified ID. Attachments can include screenshots, error logs, or other files that describe your issue. Attachment IDs are generated by the case management system when you add an attachment to a case or case communication. Attachment IDs are returned in the <a>AttachmentDetails</a> objects that are returned by the <a>DescribeCommunications</a> operation.</p> <note> <ul> <li> <p>You must have a Business, Enterprise On-Ramp, or Enterprise Support plan to use the Amazon Web Services Support API. </p> </li> <li> <p>If you call the Amazon Web Services Support API from an account that doesn\'t have a Business, Enterprise On-Ramp, or Enterprise Support plan, the <code>SubscriptionRequiredException</code> error message appears. For information about changing your support plan, see <a href="http://aws.amazon.com/premiumsupport/">Amazon Web Services Support</a>.</p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(DescribeAttachmentRequestSchema)
    .output(DescribeAttachmentResponseSchema),
  postXAmzTargetAWSSupport20130415DescribeCases: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSSupport_20130415.DescribeCases',
      description:
        '<p>Returns a list of cases that you specify by passing one or more case IDs. You can use the <code>afterTime</code> and <code>beforeTime</code> parameters to filter the cases by date. You can set values for the <code>includeResolvedCases</code> and <code>includeCommunications</code> parameters to specify how much information to return.</p> <p>The response returns the following in JSON format:</p> <ul> <li> <p>One or more <a href="https://docs.aws.amazon.com/awssupport/latest/APIReference/API_CaseDetails.html">CaseDetails</a> data types.</p> </li> <li> <p>One or more <code>nextToken</code> values, which specify where to paginate the returned records represented by the <code>CaseDetails</code> objects.</p> </li> </ul> <p>Case data is available for 12 months after creation. If a case was created more than 12 months ago, a request might return an error.</p> <note> <ul> <li> <p>You must have a Business, Enterprise On-Ramp, or Enterprise Support plan to use the Amazon Web Services Support API. </p> </li> <li> <p>If you call the Amazon Web Services Support API from an account that doesn\'t have a Business, Enterprise On-Ramp, or Enterprise Support plan, the <code>SubscriptionRequiredException</code> error message appears. For information about changing your support plan, see <a href="http://aws.amazon.com/premiumsupport/">Amazon Web Services Support</a>.</p> </li> </ul> </note>',
      successDescription: 'Success',
    })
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
    .output(DescribeCasesResponseSchema),
  postXAmzTargetAWSSupport20130415DescribeCommunications: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSSupport_20130415.DescribeCommunications',
      description:
        '<p>Returns communications and attachments for one or more support cases. Use the <code>afterTime</code> and <code>beforeTime</code> parameters to filter by date. You can use the <code>caseId</code> parameter to restrict the results to a specific case.</p> <p>Case data is available for 12 months after creation. If a case was created more than 12 months ago, a request for data might cause an error.</p> <p>You can use the <code>maxResults</code> and <code>nextToken</code> parameters to control the pagination of the results. Set <code>maxResults</code> to the number of cases that you want to display on each page, and use <code>nextToken</code> to specify the resumption of pagination.</p> <note> <ul> <li> <p>You must have a Business, Enterprise On-Ramp, or Enterprise Support plan to use the Amazon Web Services Support API. </p> </li> <li> <p>If you call the Amazon Web Services Support API from an account that doesn\'t have a Business, Enterprise On-Ramp, or Enterprise Support plan, the <code>SubscriptionRequiredException</code> error message appears. For information about changing your support plan, see <a href="http://aws.amazon.com/premiumsupport/">Amazon Web Services Support</a>.</p> </li> </ul> </note>',
      successDescription: 'Success',
    })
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
    .output(DescribeCommunicationsResponseSchema),
  postXAmzTargetAWSSupport20130415DescribeServices: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSSupport_20130415.DescribeServices',
      description:
        '<p>Returns the current list of Amazon Web Services services and a list of service categories for each service. You then use service names and categories in your <a>CreateCase</a> requests. Each Amazon Web Services service has its own set of categories.</p> <p>The service codes and category codes correspond to the values that appear in the <b>Service</b> and <b>Category</b> lists on the Amazon Web Services Support Center <a href="https://console.aws.amazon.com/support/home#/case/create">Create Case</a> page. The values in those fields don\'t necessarily match the service codes and categories returned by the <code>DescribeServices</code> operation. Always use the service codes and categories that the <code>DescribeServices</code> operation returns, so that you have the most recent set of service and category codes.</p> <note> <ul> <li> <p>You must have a Business, Enterprise On-Ramp, or Enterprise Support plan to use the Amazon Web Services Support API. </p> </li> <li> <p>If you call the Amazon Web Services Support API from an account that doesn\'t have a Business, Enterprise On-Ramp, or Enterprise Support plan, the <code>SubscriptionRequiredException</code> error message appears. For information about changing your support plan, see <a href="http://aws.amazon.com/premiumsupport/">Amazon Web Services Support</a>.</p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(DescribeServicesRequestSchema)
    .output(DescribeServicesResponseSchema),
  postXAmzTargetAWSSupport20130415DescribeSeverityLevels: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSSupport_20130415.DescribeSeverityLevels',
      description:
        '<p>Returns the list of severity levels that you can assign to a support case. The severity level for a case is also a field in the <a>CaseDetails</a> data type that you include for a <a>CreateCase</a> request.</p> <note> <ul> <li> <p>You must have a Business, Enterprise On-Ramp, or Enterprise Support plan to use the Amazon Web Services Support API. </p> </li> <li> <p>If you call the Amazon Web Services Support API from an account that doesn\'t have a Business, Enterprise On-Ramp, or Enterprise Support plan, the <code>SubscriptionRequiredException</code> error message appears. For information about changing your support plan, see <a href="http://aws.amazon.com/premiumsupport/">Amazon Web Services Support</a>.</p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(DescribeSeverityLevelsRequestSchema)
    .output(DescribeSeverityLevelsResponseSchema),
  postXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckRefreshStatuses: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckRefreshStatuses',
      description:
        '<p>Returns the refresh status of the Trusted Advisor checks that have the specified check IDs. You can get the check IDs by calling the <a>DescribeTrustedAdvisorChecks</a> operation.</p> <p>Some checks are refreshed automatically, and you can\'t return their refresh statuses by using the <code>DescribeTrustedAdvisorCheckRefreshStatuses</code> operation. If you call this operation for these checks, you might see an <code>InvalidParameterValue</code> error.</p> <note> <ul> <li> <p>You must have a Business, Enterprise On-Ramp, or Enterprise Support plan to use the Amazon Web Services Support API. </p> </li> <li> <p>If you call the Amazon Web Services Support API from an account that doesn\'t have a Business, Enterprise On-Ramp, or Enterprise Support plan, the <code>SubscriptionRequiredException</code> error message appears. For information about changing your support plan, see <a href="http://aws.amazon.com/premiumsupport/">Amazon Web Services Support</a>.</p> </li> </ul> </note> <p>To call the Trusted Advisor operations in the Amazon Web Services Support API, you must use the US East (N. Virginia) endpoint. Currently, the US West (Oregon) and Europe (Ireland) endpoints don\'t support the Trusted Advisor operations. For more information, see <a href="https://docs.aws.amazon.com/awssupport/latest/user/about-support-api.html#endpoint">About the Amazon Web Services Support API</a> in the <i>Amazon Web Services Support User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(DescribeTrustedAdvisorCheckRefreshStatusesRequestSchema)
    .output(DescribeTrustedAdvisorCheckRefreshStatusesResponseSchema),
  postXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckResult: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckResult',
      description:
        '<p>Returns the results of the Trusted Advisor check that has the specified check ID. You can get the check IDs by calling the <a>DescribeTrustedAdvisorChecks</a> operation.</p> <p>The response contains a <a>TrustedAdvisorCheckResult</a> object, which contains these three objects:</p> <ul> <li> <p> <a>TrustedAdvisorCategorySpecificSummary</a> </p> </li> <li> <p> <a>TrustedAdvisorResourceDetail</a> </p> </li> <li> <p> <a>TrustedAdvisorResourcesSummary</a> </p> </li> </ul> <p>In addition, the response contains these fields:</p> <ul> <li> <p> <b>status</b> - The alert status of the check can be <code>ok</code> (green), <code>warning</code> (yellow), <code>error</code> (red), or <code>not_available</code>.</p> </li> <li> <p> <b>timestamp</b> - The time of the last refresh of the check.</p> </li> <li> <p> <b>checkId</b> - The unique identifier for the check.</p> </li> </ul> <note> <ul> <li> <p>You must have a Business, Enterprise On-Ramp, or Enterprise Support plan to use the Amazon Web Services Support API. </p> </li> <li> <p>If you call the Amazon Web Services Support API from an account that doesn\'t have a Business, Enterprise On-Ramp, or Enterprise Support plan, the <code>SubscriptionRequiredException</code> error message appears. For information about changing your support plan, see <a href="http://aws.amazon.com/premiumsupport/">Amazon Web Services Support</a>.</p> </li> </ul> </note> <p>To call the Trusted Advisor operations in the Amazon Web Services Support API, you must use the US East (N. Virginia) endpoint. Currently, the US West (Oregon) and Europe (Ireland) endpoints don\'t support the Trusted Advisor operations. For more information, see <a href="https://docs.aws.amazon.com/awssupport/latest/user/about-support-api.html#endpoint">About the Amazon Web Services Support API</a> in the <i>Amazon Web Services Support User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(DescribeTrustedAdvisorCheckResultRequestSchema)
    .output(DescribeTrustedAdvisorCheckResultResponseSchema),
  postXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckSummaries: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckSummaries',
      description:
        '<p>Returns the results for the Trusted Advisor check summaries for the check IDs that you specified. You can get the check IDs by calling the <a>DescribeTrustedAdvisorChecks</a> operation.</p> <p>The response contains an array of <a>TrustedAdvisorCheckSummary</a> objects.</p> <note> <ul> <li> <p>You must have a Business, Enterprise On-Ramp, or Enterprise Support plan to use the Amazon Web Services Support API. </p> </li> <li> <p>If you call the Amazon Web Services Support API from an account that doesn\'t have a Business, Enterprise On-Ramp, or Enterprise Support plan, the <code>SubscriptionRequiredException</code> error message appears. For information about changing your support plan, see <a href="http://aws.amazon.com/premiumsupport/">Amazon Web Services Support</a>.</p> </li> </ul> </note> <p>To call the Trusted Advisor operations in the Amazon Web Services Support API, you must use the US East (N. Virginia) endpoint. Currently, the US West (Oregon) and Europe (Ireland) endpoints don\'t support the Trusted Advisor operations. For more information, see <a href="https://docs.aws.amazon.com/awssupport/latest/user/about-support-api.html#endpoint">About the Amazon Web Services Support API</a> in the <i>Amazon Web Services Support User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(DescribeTrustedAdvisorCheckSummariesRequestSchema)
    .output(DescribeTrustedAdvisorCheckSummariesResponseSchema),
  postXAmzTargetAWSSupport20130415DescribeTrustedAdvisorChecks: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorChecks',
      description:
        '<p>Returns information about all available Trusted Advisor checks, including the name, ID, category, description, and metadata. You must specify a language code.</p> <p>The response contains a <a>TrustedAdvisorCheckDescription</a> object for each check. You must set the Amazon Web Services Region to us-east-1.</p> <note> <ul> <li> <p>You must have a Business, Enterprise On-Ramp, or Enterprise Support plan to use the Amazon Web Services Support API. </p> </li> <li> <p>If you call the Amazon Web Services Support API from an account that doesn\'t have a Business, Enterprise On-Ramp, or Enterprise Support plan, the <code>SubscriptionRequiredException</code> error message appears. For information about changing your support plan, see <a href="http://aws.amazon.com/premiumsupport/">Amazon Web Services Support</a>.</p> </li> <li> <p>The names and descriptions for Trusted Advisor checks are subject to change. We recommend that you specify the check ID in your code to uniquely identify a check.</p> </li> </ul> </note> <p>To call the Trusted Advisor operations in the Amazon Web Services Support API, you must use the US East (N. Virginia) endpoint. Currently, the US West (Oregon) and Europe (Ireland) endpoints don\'t support the Trusted Advisor operations. For more information, see <a href="https://docs.aws.amazon.com/awssupport/latest/user/about-support-api.html#endpoint">About the Amazon Web Services Support API</a> in the <i>Amazon Web Services Support User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(DescribeTrustedAdvisorChecksRequestSchema)
    .output(DescribeTrustedAdvisorChecksResponseSchema),
  postXAmzTargetAWSSupport20130415RefreshTrustedAdvisorCheck: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSSupport_20130415.RefreshTrustedAdvisorCheck',
      description:
        '<p>Refreshes the Trusted Advisor check that you specify using the check ID. You can get the check IDs by calling the <a>DescribeTrustedAdvisorChecks</a> operation.</p> <p>Some checks are refreshed automatically. If you call the <code>RefreshTrustedAdvisorCheck</code> operation to refresh them, you might see the <code>InvalidParameterValue</code> error.</p> <p>The response contains a <a>TrustedAdvisorCheckRefreshStatus</a> object.</p> <note> <ul> <li> <p>You must have a Business, Enterprise On-Ramp, or Enterprise Support plan to use the Amazon Web Services Support API. </p> </li> <li> <p>If you call the Amazon Web Services Support API from an account that doesn\'t have a Business, Enterprise On-Ramp, or Enterprise Support plan, the <code>SubscriptionRequiredException</code> error message appears. For information about changing your support plan, see <a href="http://aws.amazon.com/premiumsupport/">Amazon Web Services Support</a>.</p> </li> </ul> </note> <p>To call the Trusted Advisor operations in the Amazon Web Services Support API, you must use the US East (N. Virginia) endpoint. Currently, the US West (Oregon) and Europe (Ireland) endpoints don\'t support the Trusted Advisor operations. For more information, see <a href="https://docs.aws.amazon.com/awssupport/latest/user/about-support-api.html#endpoint">About the Amazon Web Services Support API</a> in the <i>Amazon Web Services Support User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(RefreshTrustedAdvisorCheckRequestSchema)
    .output(RefreshTrustedAdvisorCheckResponseSchema),
  postXAmzTargetAWSSupport20130415ResolveCase: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSSupport_20130415.ResolveCase',
      description:
        '<p>Resolves a support case. This operation takes a <code>caseId</code> and returns the initial and final state of the case.</p> <note> <ul> <li> <p>You must have a Business, Enterprise On-Ramp, or Enterprise Support plan to use the Amazon Web Services Support API. </p> </li> <li> <p>If you call the Amazon Web Services Support API from an account that doesn\'t have a Business, Enterprise On-Ramp, or Enterprise Support plan, the <code>SubscriptionRequiredException</code> error message appears. For information about changing your support plan, see <a href="http://aws.amazon.com/premiumsupport/">Amazon Web Services Support</a>.</p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(ResolveCaseRequestSchema)
    .output(ResolveCaseResponseSchema),
}
