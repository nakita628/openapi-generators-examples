import { type } from 'arktype'

export const AttachmentSetIdSchema = type('string')

export type AttachmentSetIdSchema = typeof AttachmentSetIdSchema.infer

export const ExpiryTimeSchema = type('string')

export type ExpiryTimeSchema = typeof ExpiryTimeSchema.infer

export const AddAttachmentsToSetResponseSchema = type({
  'attachmentSetId?': type(AttachmentSetIdSchema).and(
    type('unknown').describe(
      'The ID of the attachment set. If an <code>attachmentSetId</code> was not specified, a new attachment set is created, and the ID of the set is returned in the response. If an <code>attachmentSetId</code> was specified, the attachments are added to the specified set, if it exists.',
    ),
  ),
  'expiryTime?': type(ExpiryTimeSchema).and(
    type('unknown').describe('The time and date when the attachment set expires.'),
  ),
}).describe(
  'The ID and expiry time of the attachment set returned by the <a>AddAttachmentsToSet</a> operation.',
)

export type AddAttachmentsToSetResponseSchema = typeof AddAttachmentsToSetResponseSchema.infer

export const FileNameSchema = type('string')

export type FileNameSchema = typeof FileNameSchema.infer

export const DataSchema = type('string')

export type DataSchema = typeof DataSchema.infer

export const AttachmentSchema = type({
  'fileName?': type(FileNameSchema).and(
    type('unknown').describe('The name of the attachment file.'),
  ),
  'data?': type(DataSchema).and(type('unknown').describe('The content of the attachment file.')),
}).describe(
  'An attachment to a case communication. The attachment consists of the file name and the content of the file.',
)

export type AttachmentSchema = typeof AttachmentSchema.infer

export const AttachmentsSchema = type(AttachmentSchema).array()

export type AttachmentsSchema = typeof AttachmentsSchema.infer

export const AddAttachmentsToSetRequestSchema = type({
  'attachmentSetId?': type(AttachmentSetIdSchema).and(
    type('unknown').describe(
      'The ID of the attachment set. If an <code>attachmentSetId</code> is not specified, a new attachment set is created, and the ID of the set is returned in the response. If an <code>attachmentSetId</code> is specified, the attachments are added to the specified set, if it exists.',
    ),
  ),
  attachments: type(AttachmentsSchema).and(
    type('unknown').describe(
      '<p>One or more attachments to add to the set. You can add up to three attachments per set. The size limit is 5 MB per attachment.</p> <p>In the <code>Attachment</code> object, use the <code>data</code> parameter to specify the contents of the attachment file. In the previous request syntax, the value for <code>data</code> appear as <code>blob</code>, which is represented as a base64-encoded string. The value for <code>fileName</code> is the name of the attachment, such as <code>troubleshoot-screenshot.png</code>.</p>',
    ),
  ),
})

export type AddAttachmentsToSetRequestSchema = typeof AddAttachmentsToSetRequestSchema.infer

export const InternalServerErrorSchema = type('unknown')

export type InternalServerErrorSchema = typeof InternalServerErrorSchema.infer

export const AttachmentSetIdNotFoundSchema = type('unknown')

export type AttachmentSetIdNotFoundSchema = typeof AttachmentSetIdNotFoundSchema.infer

export const AttachmentSetExpiredSchema = type('unknown')

export type AttachmentSetExpiredSchema = typeof AttachmentSetExpiredSchema.infer

export const AttachmentSetSizeLimitExceededSchema = type('unknown')

export type AttachmentSetSizeLimitExceededSchema = typeof AttachmentSetSizeLimitExceededSchema.infer

export const AttachmentLimitExceededSchema = type('unknown')

export type AttachmentLimitExceededSchema = typeof AttachmentLimitExceededSchema.infer

export const ResultSchema = type('boolean')

export type ResultSchema = typeof ResultSchema.infer

export const AddCommunicationToCaseResponseSchema = type({
  'result?': type(ResultSchema).and(
    type('unknown').describe(
      'True if <a>AddCommunicationToCase</a> succeeds. Otherwise, returns an error.',
    ),
  ),
}).describe('The result of the <a>AddCommunicationToCase</a> operation.')

export type AddCommunicationToCaseResponseSchema = typeof AddCommunicationToCaseResponseSchema.infer

export const CaseIdSchema = type('string')

export type CaseIdSchema = typeof CaseIdSchema.infer

export const CommunicationBodySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 8000 || ctx.mustBe('at most 8000 characters'))

export type CommunicationBodySchema = typeof CommunicationBodySchema.infer

export const CcEmailAddressSchema = type('string')

export type CcEmailAddressSchema = typeof CcEmailAddressSchema.infer

export const CcEmailAddressListSchema = type(type(CcEmailAddressSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type CcEmailAddressListSchema = typeof CcEmailAddressListSchema.infer

export const AddCommunicationToCaseRequestSchema = type({
  'caseId?': type(CaseIdSchema).and(
    type('unknown').describe(
      'The support case ID requested or returned in the call. The case ID is an alphanumeric string formatted as shown in this example: case-<i>12345678910-2013-c4c1d2bf33c5cf47</i> ',
    ),
  ),
  communicationBody: type(CommunicationBodySchema).and(
    type('unknown').describe('The body of an email communication to add to the support case.'),
  ),
  'ccEmailAddresses?': type(CcEmailAddressListSchema).and(
    type('unknown').describe(
      'The email addresses in the CC line of an email to be added to the support case.',
    ),
  ),
  'attachmentSetId?': type(AttachmentSetIdSchema).and(
    type('unknown').describe(
      'The ID of a set of one or more attachments for the communication to add to the case. Create the set by calling <a>AddAttachmentsToSet</a> ',
    ),
  ),
})

export type AddCommunicationToCaseRequestSchema = typeof AddCommunicationToCaseRequestSchema.infer

export const CaseIdNotFoundSchema = type('unknown')

export type CaseIdNotFoundSchema = typeof CaseIdNotFoundSchema.infer

export const CreateCaseResponseSchema = type({
  'caseId?': type(CaseIdSchema).and(
    type('unknown').describe(
      'The support case ID requested or returned in the call. The case ID is an alphanumeric string in the following format: case-<i>12345678910-2013-c4c1d2bf33c5cf47</i> ',
    ),
  ),
}).describe(
  'The support case ID returned by a successful completion of the <a>CreateCase</a> operation.',
)

export type CreateCaseResponseSchema = typeof CreateCaseResponseSchema.infer

export const SubjectSchema = type('string')

export type SubjectSchema = typeof SubjectSchema.infer

export const ServiceCodeSchema = type('string')

export type ServiceCodeSchema = typeof ServiceCodeSchema.infer

export const SeverityCodeSchema = type('string')

export type SeverityCodeSchema = typeof SeverityCodeSchema.infer

export const CategoryCodeSchema = type('string')

export type CategoryCodeSchema = typeof CategoryCodeSchema.infer

export const LanguageSchema = type('string')

export type LanguageSchema = typeof LanguageSchema.infer

export const IssueTypeSchema = type('string')

export type IssueTypeSchema = typeof IssueTypeSchema.infer

export const CreateCaseRequestSchema = type({
  subject: type(SubjectSchema).and(
    type('unknown').describe(
      'The title of the support case. The title appears in the <b>Subject</b> field on the Amazon Web Services Support Center <a href="https://console.aws.amazon.com/support/home#/case/create">Create Case</a> page.',
    ),
  ),
  'serviceCode?': type(ServiceCodeSchema).and(
    type('unknown').describe(
      'The code for the Amazon Web Services service. You can use the <a>DescribeServices</a> operation to get the possible <code>serviceCode</code> values.',
    ),
  ),
  'severityCode?': type(SeverityCodeSchema).and(
    type('unknown').describe(
      '<p>A value that indicates the urgency of the case. This value determines the response time according to your service level agreement with Amazon Web Services Support. You can use the <a>DescribeSeverityLevels</a> operation to get the possible values for <code>severityCode</code>. </p> <p>For more information, see <a>SeverityLevel</a> and <a href="https://docs.aws.amazon.com/awssupport/latest/user/getting-started.html#choosing-severity">Choosing a Severity</a> in the <i>Amazon Web Services Support User Guide</i>.</p> <note> <p>The availability of severity levels depends on the support plan for the Amazon Web Services account.</p> </note>',
    ),
  ),
  'categoryCode?': type(CategoryCodeSchema).and(
    type('unknown').describe(
      'The category of problem for the support case. You also use the <a>DescribeServices</a> operation to get the category code for a service. Each Amazon Web Services service defines its own set of category codes.',
    ),
  ),
  communicationBody: type(CommunicationBodySchema).and(
    type('unknown').describe(
      'The communication body text that describes the issue. This text appears in the <b>Description</b> field on the Amazon Web Services Support Center <a href="https://console.aws.amazon.com/support/home#/case/create">Create Case</a> page.',
    ),
  ),
  'ccEmailAddresses?': type(CcEmailAddressListSchema).and(
    type('unknown').describe(
      'A list of email addresses that Amazon Web Services Support copies on case correspondence. Amazon Web Services Support identifies the account that creates the case when you specify your Amazon Web Services credentials in an HTTP POST method or use the <a href="http://aws.amazon.com/tools/">Amazon Web Services SDKs</a>. ',
    ),
  ),
  'language?': type(LanguageSchema).and(
    type('unknown').describe(
      'The language in which Amazon Web Services Support handles the case. Amazon Web Services Support currently supports English ("en") and Japanese ("ja"). You must specify the ISO 639-1 code for the <code>language</code> parameter if you want support in that language.',
    ),
  ),
  'issueType?': type(IssueTypeSchema).and(
    type('unknown').describe(
      "The type of issue for the case. You can specify <code>customer-service</code> or <code>technical</code>. If you don't specify a value, the default is <code>technical</code>.",
    ),
  ),
  'attachmentSetId?': type(AttachmentSetIdSchema).and(
    type('unknown').describe(
      'The ID of a set of one or more attachments for the case. Create the set by using the <a>AddAttachmentsToSet</a> operation.',
    ),
  ),
})

export type CreateCaseRequestSchema = typeof CreateCaseRequestSchema.infer

export const CaseCreationLimitExceededSchema = type('unknown')

export type CaseCreationLimitExceededSchema = typeof CaseCreationLimitExceededSchema.infer

export const DescribeAttachmentResponseSchema = type({
  'attachment?': type(AttachmentSchema).and(
    type('unknown').describe(
      '<p>This object includes the attachment content and file name.</p> <p>In the previous response syntax, the value for the <code>data</code> parameter appears as <code>blob</code>, which is represented as a base64-encoded string. The value for <code>fileName</code> is the name of the attachment, such as <code>troubleshoot-screenshot.png</code>.</p>',
    ),
  ),
}).describe(
  'The content and file name of the attachment returned by the <a>DescribeAttachment</a> operation.',
)

export type DescribeAttachmentResponseSchema = typeof DescribeAttachmentResponseSchema.infer

export const AttachmentIdSchema = type('string')

export type AttachmentIdSchema = typeof AttachmentIdSchema.infer

export const DescribeAttachmentRequestSchema = type({
  attachmentId: type(AttachmentIdSchema).and(
    type('unknown').describe(
      'The ID of the attachment to return. Attachment IDs are returned by the <a>DescribeCommunications</a> operation.',
    ),
  ),
})

export type DescribeAttachmentRequestSchema = typeof DescribeAttachmentRequestSchema.infer

export const DescribeAttachmentLimitExceededSchema = type('unknown')

export type DescribeAttachmentLimitExceededSchema =
  typeof DescribeAttachmentLimitExceededSchema.infer

export const AttachmentIdNotFoundSchema = type('unknown')

export type AttachmentIdNotFoundSchema = typeof AttachmentIdNotFoundSchema.infer

export const DisplayIdSchema = type('string')

export type DisplayIdSchema = typeof DisplayIdSchema.infer

export const StatusSchema = type('string')

export type StatusSchema = typeof StatusSchema.infer

export const SubmittedBySchema = type('string')

export type SubmittedBySchema = typeof SubmittedBySchema.infer

export const TimeCreatedSchema = type('string')

export type TimeCreatedSchema = typeof TimeCreatedSchema.infer

export const AttachmentDetailsSchema = type({
  'attachmentId?': type(AttachmentIdSchema).and(
    type('unknown').describe('The ID of the attachment.'),
  ),
  'fileName?': type(FileNameSchema).and(
    type('unknown').describe('The file name of the attachment.'),
  ),
}).describe(
  'The file name and ID of an attachment to a case communication. You can use the ID to retrieve the attachment with the <a>DescribeAttachment</a> operation.',
)

export type AttachmentDetailsSchema = typeof AttachmentDetailsSchema.infer

export const AttachmentSetSchema = type(AttachmentDetailsSchema).array()

export type AttachmentSetSchema = typeof AttachmentSetSchema.infer

export const CommunicationSchema = type({
  'caseId?': type(CaseIdSchema).and(
    type('unknown').describe(
      'The support case ID requested or returned in the call. The case ID is an alphanumeric string formatted as shown in this example: case-<i>12345678910-2013-c4c1d2bf33c5cf47</i> ',
    ),
  ),
  'body?': type(CommunicationBodySchema).and(
    type('unknown').describe(
      'The text of the communication between the customer and Amazon Web Services Support.',
    ),
  ),
  'submittedBy?': type(SubmittedBySchema).and(
    type('unknown').describe(
      'The identity of the account that submitted, or responded to, the support case. Customer entries include the role or IAM user as well as the email address. For example, "AdminRole (Role) &lt;janedoe@example.com&gt;. Entries from the Amazon Web Services Support team display "Amazon Web Services," and don\'t show an email address. ',
    ),
  ),
  'timeCreated?': type(TimeCreatedSchema).and(
    type('unknown').describe('The time the communication was created.'),
  ),
  'attachmentSet?': type(AttachmentSetSchema).and(
    type('unknown').describe('Information about the attachments to the case communication.'),
  ),
}).describe(
  'A communication associated with a support case. The communication consists of the case ID, the message body, attachment information, the submitter of the communication, and the date and time of the communication.',
)

export type CommunicationSchema = typeof CommunicationSchema.infer

export const CommunicationListSchema = type(CommunicationSchema).array()

export type CommunicationListSchema = typeof CommunicationListSchema.infer

export const NextTokenSchema = type('string')

export type NextTokenSchema = typeof NextTokenSchema.infer

export const RecentCaseCommunicationsSchema = type({
  'communications?': type(CommunicationListSchema).and(
    type('unknown').describe('The five most recent communications associated with the case.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('A resumption point for pagination.'),
  ),
}).describe('The five most recent communications associated with the case.')

export type RecentCaseCommunicationsSchema = typeof RecentCaseCommunicationsSchema.infer

export const CaseDetailsSchema = type({
  'caseId?': type(CaseIdSchema).and(
    type('unknown').describe(
      'The support case ID requested or returned in the call. The case ID is an alphanumeric string formatted as shown in this example: case-<i>12345678910-2013-c4c1d2bf33c5cf47</i> ',
    ),
  ),
  'displayId?': type(DisplayIdSchema).and(
    type('unknown').describe(
      'The ID displayed for the case in the Amazon Web Services Support Center. This is a numeric string.',
    ),
  ),
  'subject?': type(SubjectSchema).and(
    type('unknown').describe(
      'The subject line for the case in the Amazon Web Services Support Center.',
    ),
  ),
  'status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the case.</p> <p>Valid values:</p> <ul> <li> <p> <code>opened</code> </p> </li> <li> <p> <code>pending-customer-action</code> </p> </li> <li> <p> <code>reopened</code> </p> </li> <li> <p> <code>resolved</code> </p> </li> <li> <p> <code>unassigned</code> </p> </li> <li> <p> <code>work-in-progress</code> </p> </li> </ul>',
    ),
  ),
  'serviceCode?': type(ServiceCodeSchema).and(
    type('unknown').describe(
      'The code for the Amazon Web Services service. You can get a list of codes and the corresponding service names by calling <a>DescribeServices</a>.',
    ),
  ),
  'categoryCode?': type(CategoryCodeSchema).and(
    type('unknown').describe('The category of problem for the support case.'),
  ),
  'severityCode?': type(SeverityCodeSchema).and(
    type('unknown').describe(
      'The code for the severity level returned by the call to <a>DescribeSeverityLevels</a>.',
    ),
  ),
  'submittedBy?': type(SubmittedBySchema).and(
    type('unknown').describe('The email address of the account that submitted the case.'),
  ),
  'timeCreated?': type(TimeCreatedSchema).and(
    type('unknown').describe(
      'The time that the case was created in the Amazon Web Services Support Center.',
    ),
  ),
  'recentCommunications?': type(RecentCaseCommunicationsSchema).and(
    type('unknown').describe(
      'The five most recent communications between you and Amazon Web Services Support Center, including the IDs of any attachments to the communications. Also includes a <code>nextToken</code> that you can use to retrieve earlier communications.',
    ),
  ),
  'ccEmailAddresses?': type(CcEmailAddressListSchema).and(
    type('unknown').describe(
      'The email addresses that receive copies of communication about the case.',
    ),
  ),
  'language?': type(LanguageSchema).and(
    type('unknown').describe(
      'The language in which Amazon Web Services Support handles the case. Amazon Web Services Support currently supports English ("en") and Japanese ("ja"). You must specify the ISO 639-1 code for the <code>language</code> parameter if you want support in that language.',
    ),
  ),
}).describe(
  '<p>A JSON-formatted object that contains the metadata for a support case. It is contained in the response from a <a>DescribeCases</a> request. <b>CaseDetails</b> contains the following fields:</p> <ul> <li> <p> <b>caseId</b> - The support case ID requested or returned in the call. The case ID is an alphanumeric string formatted as shown in this example: case-<i>12345678910-2013-c4c1d2bf33c5cf47</i>.</p> </li> <li> <p> <b>categoryCode</b> - The category of problem for the support case. Corresponds to the <code>CategoryCode</code> values returned by a call to <a>DescribeServices</a>.</p> </li> <li> <p> <b>displayId</b> - The identifier for the case on pages in the Amazon Web Services Support Center.</p> </li> <li> <p> <b>language</b> - The language in which Amazon Web Services Support handles the case. Amazon Web Services Support currently supports English ("en") and Japanese ("ja"). You must specify the ISO 639-1 code for the <code>language</code> parameter if you want support in that language.</p> </li> <li> <p> <b>nextToken</b> - A resumption point for pagination.</p> </li> <li> <p> <b>recentCommunications</b> - One or more <a>Communication</a> objects. Fields of these objects are <code>attachments</code>, <code>body</code>, <code>caseId</code>, <code>submittedBy</code>, and <code>timeCreated</code>.</p> </li> <li> <p> <b>serviceCode</b> - The identifier for the Amazon Web Services service that corresponds to the service code defined in the call to <a>DescribeServices</a>.</p> </li> <li> <p> <b>severityCode</b> - The severity code assigned to the case. Contains one of the values returned by the call to <a>DescribeSeverityLevels</a>. The possible values are: <code>low</code>, <code>normal</code>, <code>high</code>, <code>urgent</code>, and <code>critical</code>.</p> </li> <li> <p> <b>status</b> - The status of the case in the Amazon Web Services Support Center. Valid values:</p> <ul> <li> <p> <code>opened</code> </p> </li> <li> <p> <code>pending-customer-action</code> </p> </li> <li> <p> <code>reopened</code> </p> </li> <li> <p> <code>resolved</code> </p> </li> <li> <p> <code>unassigned</code> </p> </li> <li> <p> <code>work-in-progress</code> </p> </li> </ul> </li> <li> <p> <b>subject</b> - The subject line of the case.</p> </li> <li> <p> <b>submittedBy</b> - The email address of the account that submitted the case.</p> </li> <li> <p> <b>timeCreated</b> - The time the case was created, in ISO-8601 format.</p> </li> </ul>',
)

export type CaseDetailsSchema = typeof CaseDetailsSchema.infer

export const CaseListSchema = type(CaseDetailsSchema).array()

export type CaseListSchema = typeof CaseListSchema.infer

export const DescribeCasesResponseSchema = type({
  'cases?': type(CaseListSchema).and(
    type('unknown').describe('The details for the cases that match the request.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('A resumption point for pagination.'),
  ),
}).describe(
  'Returns an array of <a href="https://docs.aws.amazon.com/awssupport/latest/APIReference/API_CaseDetails.html">CaseDetails</a> objects and a <code>nextToken</code> that defines a point for pagination in the result set.',
)

export type DescribeCasesResponseSchema = typeof DescribeCasesResponseSchema.infer

export const CaseIdListSchema = type(type(CaseIdSchema).array()).and(type('0 <= unknown[] <= 100'))

export type CaseIdListSchema = typeof CaseIdListSchema.infer

export const AfterTimeSchema = type('string')

export type AfterTimeSchema = typeof AfterTimeSchema.infer

export const BeforeTimeSchema = type('string')

export type BeforeTimeSchema = typeof BeforeTimeSchema.infer

export const IncludeResolvedCasesSchema = type('boolean')

export type IncludeResolvedCasesSchema = typeof IncludeResolvedCasesSchema.infer

export const MaxResultsSchema = type('number.integer >= 10 & number.integer <= 100')

export type MaxResultsSchema = typeof MaxResultsSchema.infer

export const IncludeCommunicationsSchema = type('boolean')

export type IncludeCommunicationsSchema = typeof IncludeCommunicationsSchema.infer

export const DescribeCasesRequestSchema = type({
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
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('A resumption point for pagination.'),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return before paginating.'),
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
})

export type DescribeCasesRequestSchema = typeof DescribeCasesRequestSchema.infer

export const DescribeCommunicationsResponseSchema = type({
  'communications?': type(CommunicationListSchema).and(
    type('unknown').describe('The communications for the case.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('A resumption point for pagination.'),
  ),
}).describe('The communications returned by the <a>DescribeCommunications</a> operation.')

export type DescribeCommunicationsResponseSchema = typeof DescribeCommunicationsResponseSchema.infer

export const DescribeCommunicationsRequestSchema = type({
  caseId: type(CaseIdSchema).and(
    type('unknown').describe(
      'The support case ID requested or returned in the call. The case ID is an alphanumeric string formatted as shown in this example: case-<i>12345678910-2013-c4c1d2bf33c5cf47</i> ',
    ),
  ),
  'beforeTime?': type(BeforeTimeSchema).and(
    type('unknown').describe(
      'The end date for a filtered date search on support case communications. Case communications are available for 12 months after creation.',
    ),
  ),
  'afterTime?': type(AfterTimeSchema).and(
    type('unknown').describe(
      'The start date for a filtered date search on support case communications. Case communications are available for 12 months after creation.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('A resumption point for pagination.'),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return before paginating.'),
  ),
})

export type DescribeCommunicationsRequestSchema = typeof DescribeCommunicationsRequestSchema.infer

export const ServiceNameSchema = type('string')

export type ServiceNameSchema = typeof ServiceNameSchema.infer

export const CategoryNameSchema = type('string')

export type CategoryNameSchema = typeof CategoryNameSchema.infer

export const CategorySchema = type({
  'code?': type(CategoryCodeSchema).and(
    type('unknown').describe('The category code for the support case.'),
  ),
  'name?': type(CategoryNameSchema).and(
    type('unknown').describe('The category name for the support case.'),
  ),
}).describe(
  'A JSON-formatted name/value pair that represents the category name and category code of the problem, selected from the <a>DescribeServices</a> response for each Amazon Web Services service.',
)

export type CategorySchema = typeof CategorySchema.infer

export const CategoryListSchema = type(CategorySchema).array()

export type CategoryListSchema = typeof CategoryListSchema.infer

export const ServiceSchema = type({
  'code?': type(ServiceCodeSchema).and(
    type('unknown').describe(
      'The code for an Amazon Web Services service returned by the <a>DescribeServices</a> response. The <code>name</code> element contains the corresponding friendly name.',
    ),
  ),
  'name?': type(ServiceNameSchema).and(
    type('unknown').describe(
      'The friendly name for an Amazon Web Services service. The <code>code</code> element contains the corresponding code.',
    ),
  ),
  'categories?': type(CategoryListSchema).and(
    type('unknown').describe(
      'A list of categories that describe the type of support issue a case describes. Categories consist of a category name and a category code. Category names and codes are passed to Amazon Web Services Support when you call <a>CreateCase</a>.',
    ),
  ),
}).describe(
  'Information about an Amazon Web Services service returned by the <a>DescribeServices</a> operation.',
)

export type ServiceSchema = typeof ServiceSchema.infer

export const ServiceListSchema = type(ServiceSchema).array()

export type ServiceListSchema = typeof ServiceListSchema.infer

export const DescribeServicesResponseSchema = type({
  'services?': type(ServiceListSchema).and(
    type('unknown').describe('A JSON-formatted list of Amazon Web Services services.'),
  ),
}).describe(
  'The list of Amazon Web Services services returned by the <a>DescribeServices</a> operation.',
)

export type DescribeServicesResponseSchema = typeof DescribeServicesResponseSchema.infer

export const ServiceCodeListSchema = type(type(ServiceCodeSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type ServiceCodeListSchema = typeof ServiceCodeListSchema.infer

export const DescribeServicesRequestSchema = type({
  'serviceCodeList?': type(ServiceCodeListSchema).and(
    type('unknown').describe(
      'A JSON-formatted list of service codes available for Amazon Web Services services.',
    ),
  ),
  'language?': type(LanguageSchema).and(
    type('unknown').describe(
      'The language in which Amazon Web Services Support handles the case. Amazon Web Services Support currently supports English ("en") and Japanese ("ja"). You must specify the ISO 639-1 code for the <code>language</code> parameter if you want support in that language.',
    ),
  ),
})

export type DescribeServicesRequestSchema = typeof DescribeServicesRequestSchema.infer

export const SeverityLevelCodeSchema = type('string')

export type SeverityLevelCodeSchema = typeof SeverityLevelCodeSchema.infer

export const SeverityLevelNameSchema = type('string')

export type SeverityLevelNameSchema = typeof SeverityLevelNameSchema.infer

export const SeverityLevelSchema = type({
  'code?': type(SeverityLevelCodeSchema).and(
    type('unknown').describe(
      '<p>The code for case severity level.</p> <p>Valid values: <code>low</code> | <code>normal</code> | <code>high</code> | <code>urgent</code> | <code>critical</code> </p>',
    ),
  ),
  'name?': type(SeverityLevelNameSchema).and(
    type('unknown').describe(
      '<p>The name of the severity level that corresponds to the severity level code.</p> <note> <p>The values returned by the API are different from the values that appear in the Amazon Web Services Support Center. For example, the API uses the code <code>low</code>, but the name appears as General guidance in Support Center. </p> <p>The following are the API code names and how they appear in the console:</p> <ul> <li> <p> <code>low</code> - General guidance</p> </li> <li> <p> <code>normal</code> - System impaired</p> </li> <li> <p> <code>high</code> - Production system impaired</p> </li> <li> <p> <code>urgent</code> - Production system down</p> </li> <li> <p> <code>critical</code> - Business-critical system down</p> </li> </ul> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/awssupport/latest/user/case-management.html#choosing-severity">Choosing a severity</a> in the <i>Amazon Web Services Support User Guide</i>.</p>',
    ),
  ),
}).describe(
  'A code and name pair that represents the severity level of a support case. The available values depend on the support plan for the account. For more information, see <a href="https://docs.aws.amazon.com/awssupport/latest/user/case-management.html#choosing-severity">Choosing a severity</a> in the <i>Amazon Web Services Support User Guide</i>.',
)

export type SeverityLevelSchema = typeof SeverityLevelSchema.infer

export const SeverityLevelsListSchema = type(SeverityLevelSchema).array()

export type SeverityLevelsListSchema = typeof SeverityLevelsListSchema.infer

export const DescribeSeverityLevelsResponseSchema = type({
  'severityLevels?': type(SeverityLevelsListSchema).and(
    type('unknown').describe(
      'The available severity levels for the support case. Available severity levels are defined by your service level agreement with Amazon Web Services.',
    ),
  ),
}).describe('The list of severity levels returned by the <a>DescribeSeverityLevels</a> operation.')

export type DescribeSeverityLevelsResponseSchema = typeof DescribeSeverityLevelsResponseSchema.infer

export const DescribeSeverityLevelsRequestSchema = type({
  'language?': type(LanguageSchema).and(
    type('unknown').describe(
      'The language in which Amazon Web Services Support handles the case. Amazon Web Services Support currently supports English ("en") and Japanese ("ja"). You must specify the ISO 639-1 code for the <code>language</code> parameter if you want support in that language.',
    ),
  ),
})

export type DescribeSeverityLevelsRequestSchema = typeof DescribeSeverityLevelsRequestSchema.infer

export const StringSchema = type('string')

export type StringSchema = typeof StringSchema.infer

export const LongSchema = type('number.integer')

export type LongSchema = typeof LongSchema.infer

export const TrustedAdvisorCheckRefreshStatusSchema = type({
  checkId: type(StringSchema).and(
    type('unknown').describe('The unique identifier for the Trusted Advisor check.'),
  ),
  status: type(StringSchema).and(
    type('unknown').describe(
      '<p>The status of the Trusted Advisor check for which a refresh has been requested: </p> <ul> <li> <p> <code>none</code> - The check is not refreshed or the non-success status exceeds the timeout</p> </li> <li> <p> <code>enqueued</code> - The check refresh requests has entered the refresh queue</p> </li> <li> <p> <code>processing</code> - The check refresh request is picked up by the rule processing engine</p> </li> <li> <p> <code>success</code> - The check is successfully refreshed</p> </li> <li> <p> <code>abandoned</code> - The check refresh has failed</p> </li> </ul>',
    ),
  ),
  millisUntilNextRefreshable: type(LongSchema).and(
    type('unknown').describe(
      'The amount of time, in milliseconds, until the Trusted Advisor check is eligible for refresh.',
    ),
  ),
}).describe('The refresh status of a Trusted Advisor check.')

export type TrustedAdvisorCheckRefreshStatusSchema =
  typeof TrustedAdvisorCheckRefreshStatusSchema.infer

export const TrustedAdvisorCheckRefreshStatusListSchema = type(
  TrustedAdvisorCheckRefreshStatusSchema,
).array()

export type TrustedAdvisorCheckRefreshStatusListSchema =
  typeof TrustedAdvisorCheckRefreshStatusListSchema.infer

export const DescribeTrustedAdvisorCheckRefreshStatusesResponseSchema = type({
  statuses: type(TrustedAdvisorCheckRefreshStatusListSchema).and(
    type('unknown').describe('The refresh status of the specified Trusted Advisor checks.'),
  ),
}).describe(
  'The statuses of the Trusted Advisor checks returned by the <a>DescribeTrustedAdvisorCheckRefreshStatuses</a> operation.',
)

export type DescribeTrustedAdvisorCheckRefreshStatusesResponseSchema =
  typeof DescribeTrustedAdvisorCheckRefreshStatusesResponseSchema.infer

export const StringListSchema = type(StringSchema).array()

export type StringListSchema = typeof StringListSchema.infer

export const DescribeTrustedAdvisorCheckRefreshStatusesRequestSchema = type({
  checkIds: type(StringListSchema).and(
    type('unknown').describe(
      '<p>The IDs of the Trusted Advisor checks to get the status.</p> <note> <p>If you specify the check ID of a check that is automatically refreshed, you might see an <code>InvalidParameterValue</code> error.</p> </note>',
    ),
  ),
})

export type DescribeTrustedAdvisorCheckRefreshStatusesRequestSchema =
  typeof DescribeTrustedAdvisorCheckRefreshStatusesRequestSchema.infer

export const TrustedAdvisorResourcesSummarySchema = type({
  resourcesProcessed: type(LongSchema).and(
    type('unknown').describe(
      'The number of Amazon Web Services resources that were analyzed by the Trusted Advisor check.',
    ),
  ),
  resourcesFlagged: type(LongSchema).and(
    type('unknown').describe(
      'The number of Amazon Web Services resources that were flagged (listed) by the Trusted Advisor check.',
    ),
  ),
  resourcesIgnored: type(LongSchema).and(
    type('unknown').describe(
      'The number of Amazon Web Services resources ignored by Trusted Advisor because information was unavailable.',
    ),
  ),
  resourcesSuppressed: type(LongSchema).and(
    type('unknown').describe(
      'The number of Amazon Web Services resources ignored by Trusted Advisor because they were marked as suppressed by the user.',
    ),
  ),
}).describe(
  'Details about Amazon Web Services resources that were analyzed in a call to Trusted Advisor <a>DescribeTrustedAdvisorCheckSummaries</a>.',
)

export type TrustedAdvisorResourcesSummarySchema = typeof TrustedAdvisorResourcesSummarySchema.infer

export const DoubleSchema = type('number')

export type DoubleSchema = typeof DoubleSchema.infer

export const TrustedAdvisorCostOptimizingSummarySchema = type({
  estimatedMonthlySavings: type(DoubleSchema).and(
    type('unknown').describe(
      'The estimated monthly savings that might be realized if the recommended operations are taken.',
    ),
  ),
  estimatedPercentMonthlySavings: type(DoubleSchema).and(
    type('unknown').describe(
      'The estimated percentage of savings that might be realized if the recommended operations are taken.',
    ),
  ),
}).describe(
  'The estimated cost savings that might be realized if the recommended operations are taken.',
)

export type TrustedAdvisorCostOptimizingSummarySchema =
  typeof TrustedAdvisorCostOptimizingSummarySchema.infer

export const TrustedAdvisorCategorySpecificSummarySchema = type({
  'costOptimizing?': type(TrustedAdvisorCostOptimizingSummarySchema).and(
    type('unknown').describe(
      'The summary information about cost savings for a Trusted Advisor check that is in the Cost Optimizing category.',
    ),
  ),
}).describe(
  'The container for summary information that relates to the category of the Trusted Advisor check.',
)

export type TrustedAdvisorCategorySpecificSummarySchema =
  typeof TrustedAdvisorCategorySpecificSummarySchema.infer

export const BooleanSchema = type('boolean')

export type BooleanSchema = typeof BooleanSchema.infer

export const TrustedAdvisorResourceDetailSchema = type({
  status: type(StringSchema).and(
    type('unknown').describe(
      'The status code for the resource identified in the Trusted Advisor check.',
    ),
  ),
  'region?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services Region in which the identified resource is located.',
    ),
  ),
  resourceId: type(StringSchema).and(
    type('unknown').describe('The unique identifier for the identified resource.'),
  ),
  'isSuppressed?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the Amazon Web Services resource was ignored by Trusted Advisor because it was marked as suppressed by the user.',
    ),
  ),
  metadata: type(StringListSchema).and(
    type('unknown').describe(
      'Additional information about the identified resource. The exact metadata and its order can be obtained by inspecting the <a>TrustedAdvisorCheckDescription</a> object returned by the call to <a>DescribeTrustedAdvisorChecks</a>. <b>Metadata</b> contains all the data that is shown in the Excel download, even in those cases where the UI shows just summary data.',
    ),
  ),
}).describe('Contains information about a resource identified by a Trusted Advisor check.')

export type TrustedAdvisorResourceDetailSchema = typeof TrustedAdvisorResourceDetailSchema.infer

export const TrustedAdvisorResourceDetailListSchema = type(
  TrustedAdvisorResourceDetailSchema,
).array()

export type TrustedAdvisorResourceDetailListSchema =
  typeof TrustedAdvisorResourceDetailListSchema.infer

export const TrustedAdvisorCheckResultSchema = type({
  checkId: type(StringSchema).and(
    type('unknown').describe('The unique identifier for the Trusted Advisor check.'),
  ),
  timestamp: type(StringSchema).and(
    type('unknown').describe('The time of the last refresh of the check.'),
  ),
  status: type(StringSchema).and(
    type('unknown').describe(
      'The alert status of the check: "ok" (green), "warning" (yellow), "error" (red), or "not_available".',
    ),
  ),
  resourcesSummary: TrustedAdvisorResourcesSummarySchema,
  categorySpecificSummary: type(TrustedAdvisorCategorySpecificSummarySchema).and(
    type('unknown').describe(
      'Summary information that relates to the category of the check. Cost Optimizing is the only category that is currently supported.',
    ),
  ),
  flaggedResources: type(TrustedAdvisorResourceDetailListSchema).and(
    type('unknown').describe('The details about each resource listed in the check result.'),
  ),
}).describe(
  'The results of a Trusted Advisor check returned by <a>DescribeTrustedAdvisorCheckResult</a>.',
)

export type TrustedAdvisorCheckResultSchema = typeof TrustedAdvisorCheckResultSchema.infer

export const DescribeTrustedAdvisorCheckResultResponseSchema = type({
  'result?': type(TrustedAdvisorCheckResultSchema).and(
    type('unknown').describe('The detailed results of the Trusted Advisor check.'),
  ),
}).describe(
  'The result of the Trusted Advisor check returned by the <a>DescribeTrustedAdvisorCheckResult</a> operation.',
)

export type DescribeTrustedAdvisorCheckResultResponseSchema =
  typeof DescribeTrustedAdvisorCheckResultResponseSchema.infer

export const DescribeTrustedAdvisorCheckResultRequestSchema = type({
  checkId: type(StringSchema).and(
    type('unknown').describe('The unique identifier for the Trusted Advisor check.'),
  ),
  'language?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The ISO 639-1 code for the language that you want your check results to appear in.</p> <p>The Amazon Web Services Support API currently supports the following languages for Trusted Advisor:</p> <ul> <li> <p>Chinese, Simplified - <code>zh</code> </p> </li> <li> <p>Chinese, Traditional - <code>zh_TW</code> </p> </li> <li> <p>English - <code>en</code> </p> </li> <li> <p>French - <code>fr</code> </p> </li> <li> <p>German - <code>de</code> </p> </li> <li> <p>Indonesian - <code>id</code> </p> </li> <li> <p>Italian - <code>it</code> </p> </li> <li> <p>Japanese - <code>ja</code> </p> </li> <li> <p>Korean - <code>ko</code> </p> </li> <li> <p>Portuguese, Brazilian - <code>pt_BR</code> </p> </li> <li> <p>Spanish - <code>es</code> </p> </li> </ul>',
    ),
  ),
}).describe('<p/>')

export type DescribeTrustedAdvisorCheckResultRequestSchema =
  typeof DescribeTrustedAdvisorCheckResultRequestSchema.infer

export const TrustedAdvisorCheckSummarySchema = type({
  checkId: type(StringSchema).and(
    type('unknown').describe('The unique identifier for the Trusted Advisor check.'),
  ),
  timestamp: type(StringSchema).and(
    type('unknown').describe('The time of the last refresh of the check.'),
  ),
  status: type(StringSchema).and(
    type('unknown').describe(
      'The alert status of the check: "ok" (green), "warning" (yellow), "error" (red), or "not_available".',
    ),
  ),
  'hasFlaggedResources?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the Trusted Advisor check has flagged resources.'),
  ),
  resourcesSummary: TrustedAdvisorResourcesSummarySchema,
  categorySpecificSummary: type(TrustedAdvisorCategorySpecificSummarySchema).and(
    type('unknown').describe(
      'Summary information that relates to the category of the check. Cost Optimizing is the only category that is currently supported.',
    ),
  ),
}).describe(
  'A summary of a Trusted Advisor check result, including the alert status, last refresh, and number of resources examined.',
)

export type TrustedAdvisorCheckSummarySchema = typeof TrustedAdvisorCheckSummarySchema.infer

export const TrustedAdvisorCheckSummaryListSchema = type(TrustedAdvisorCheckSummarySchema).array()

export type TrustedAdvisorCheckSummaryListSchema = typeof TrustedAdvisorCheckSummaryListSchema.infer

export const DescribeTrustedAdvisorCheckSummariesResponseSchema = type({
  summaries: type(TrustedAdvisorCheckSummaryListSchema).and(
    type('unknown').describe('The summary information for the requested Trusted Advisor checks.'),
  ),
}).describe(
  'The summaries of the Trusted Advisor checks returned by the <a>DescribeTrustedAdvisorCheckSummaries</a> operation.',
)

export type DescribeTrustedAdvisorCheckSummariesResponseSchema =
  typeof DescribeTrustedAdvisorCheckSummariesResponseSchema.infer

export const DescribeTrustedAdvisorCheckSummariesRequestSchema = type({
  checkIds: type(StringListSchema).and(
    type('unknown').describe('The IDs of the Trusted Advisor checks.'),
  ),
})

export type DescribeTrustedAdvisorCheckSummariesRequestSchema =
  typeof DescribeTrustedAdvisorCheckSummariesRequestSchema.infer

export const TrustedAdvisorCheckDescriptionSchema = type({
  id: type(StringSchema).and(
    type('unknown').describe('The unique identifier for the Trusted Advisor check.'),
  ),
  name: type(StringSchema).and(
    type('unknown').describe('The display name for the Trusted Advisor check.'),
  ),
  description: type(StringSchema).and(
    type('unknown').describe(
      'The description of the Trusted Advisor check, which includes the alert criteria and recommended operations (contains HTML markup).',
    ),
  ),
  category: type(StringSchema).and(
    type('unknown').describe('The category of the Trusted Advisor check.'),
  ),
  metadata: type(StringListSchema).and(
    type('unknown').describe(
      'The column headings for the data returned by the Trusted Advisor check. The order of the headings corresponds to the order of the data in the <b>Metadata</b> element of the <a>TrustedAdvisorResourceDetail</a> for the check. <b>Metadata</b> contains all the data that is shown in the Excel download, even in those cases where the UI shows just summary data. ',
    ),
  ),
}).describe('The description and metadata for a Trusted Advisor check.')

export type TrustedAdvisorCheckDescriptionSchema = typeof TrustedAdvisorCheckDescriptionSchema.infer

export const TrustedAdvisorCheckListSchema = type(TrustedAdvisorCheckDescriptionSchema).array()

export type TrustedAdvisorCheckListSchema = typeof TrustedAdvisorCheckListSchema.infer

export const DescribeTrustedAdvisorChecksResponseSchema = type({
  checks: type(TrustedAdvisorCheckListSchema).and(
    type('unknown').describe('Information about all available Trusted Advisor checks.'),
  ),
}).describe(
  'Information about the Trusted Advisor checks returned by the <a>DescribeTrustedAdvisorChecks</a> operation.',
)

export type DescribeTrustedAdvisorChecksResponseSchema =
  typeof DescribeTrustedAdvisorChecksResponseSchema.infer

export const DescribeTrustedAdvisorChecksRequestSchema = type({
  language: type(StringSchema).and(
    type('unknown').describe(
      '<p>The ISO 639-1 code for the language that you want your checks to appear in.</p> <p>The Amazon Web Services Support API currently supports the following languages for Trusted Advisor:</p> <ul> <li> <p>Chinese, Simplified - <code>zh</code> </p> </li> <li> <p>Chinese, Traditional - <code>zh_TW</code> </p> </li> <li> <p>English - <code>en</code> </p> </li> <li> <p>French - <code>fr</code> </p> </li> <li> <p>German - <code>de</code> </p> </li> <li> <p>Indonesian - <code>id</code> </p> </li> <li> <p>Italian - <code>it</code> </p> </li> <li> <p>Japanese - <code>ja</code> </p> </li> <li> <p>Korean - <code>ko</code> </p> </li> <li> <p>Portuguese, Brazilian - <code>pt_BR</code> </p> </li> <li> <p>Spanish - <code>es</code> </p> </li> </ul>',
    ),
  ),
})

export type DescribeTrustedAdvisorChecksRequestSchema =
  typeof DescribeTrustedAdvisorChecksRequestSchema.infer

export const RefreshTrustedAdvisorCheckResponseSchema = type({
  status: type(TrustedAdvisorCheckRefreshStatusSchema).and(
    type('unknown').describe(
      'The current refresh status for a check, including the amount of time until the check is eligible for refresh.',
    ),
  ),
}).describe('The current refresh status of a Trusted Advisor check.')

export type RefreshTrustedAdvisorCheckResponseSchema =
  typeof RefreshTrustedAdvisorCheckResponseSchema.infer

export const RefreshTrustedAdvisorCheckRequestSchema = type({
  checkId: type(StringSchema).and(
    type('unknown').describe(
      '<p>The unique identifier for the Trusted Advisor check to refresh.</p> <note> <p>Specifying the check ID of a check that is automatically refreshed causes an <code>InvalidParameterValue</code> error.</p> </note>',
    ),
  ),
}).describe('<p/>')

export type RefreshTrustedAdvisorCheckRequestSchema =
  typeof RefreshTrustedAdvisorCheckRequestSchema.infer

export const CaseStatusSchema = type('string')

export type CaseStatusSchema = typeof CaseStatusSchema.infer

export const ResolveCaseResponseSchema = type({
  'initialCaseStatus?': type(CaseStatusSchema).and(
    type('unknown').describe(
      'The status of the case when the <a>ResolveCase</a> request was sent.',
    ),
  ),
  'finalCaseStatus?': type(CaseStatusSchema).and(
    type('unknown').describe(
      'The status of the case after the <a>ResolveCase</a> request was processed.',
    ),
  ),
}).describe('The status of the case returned by the <a>ResolveCase</a> operation.')

export type ResolveCaseResponseSchema = typeof ResolveCaseResponseSchema.infer

export const ResolveCaseRequestSchema = type({
  'caseId?': type(CaseIdSchema).and(
    type('unknown').describe(
      'The support case ID requested or returned in the call. The case ID is an alphanumeric string formatted as shown in this example: case-<i>12345678910-2013-c4c1d2bf33c5cf47</i> ',
    ),
  ),
})

export type ResolveCaseRequestSchema = typeof ResolveCaseRequestSchema.infer
