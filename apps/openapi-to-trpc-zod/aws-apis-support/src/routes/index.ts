import { initTRPC } from '@trpc/server'
import { XAmzTargetAWSSupport20130415AddAttachmentsToSetRouter } from './x-amz-target-aws-support20130415-add-attachments-to-set'
import { XAmzTargetAWSSupport20130415AddCommunicationToCaseRouter } from './x-amz-target-aws-support20130415-add-communication-to-case'
import { XAmzTargetAWSSupport20130415CreateCaseRouter } from './x-amz-target-aws-support20130415-create-case'
import { XAmzTargetAWSSupport20130415DescribeAttachmentRouter } from './x-amz-target-aws-support20130415-describe-attachment'
import { XAmzTargetAWSSupport20130415DescribeCasesRouter } from './x-amz-target-aws-support20130415-describe-cases'
import { XAmzTargetAWSSupport20130415DescribeCommunicationsRouter } from './x-amz-target-aws-support20130415-describe-communications'
import { XAmzTargetAWSSupport20130415DescribeServicesRouter } from './x-amz-target-aws-support20130415-describe-services'
import { XAmzTargetAWSSupport20130415DescribeSeverityLevelsRouter } from './x-amz-target-aws-support20130415-describe-severity-levels'
import { XAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckRefreshStatusesRouter } from './x-amz-target-aws-support20130415-describe-trusted-advisor-check-refresh-statuses'
import { XAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckResultRouter } from './x-amz-target-aws-support20130415-describe-trusted-advisor-check-result'
import { XAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckSummariesRouter } from './x-amz-target-aws-support20130415-describe-trusted-advisor-check-summaries'
import { XAmzTargetAWSSupport20130415DescribeTrustedAdvisorChecksRouter } from './x-amz-target-aws-support20130415-describe-trusted-advisor-checks'
import { XAmzTargetAWSSupport20130415RefreshTrustedAdvisorCheckRouter } from './x-amz-target-aws-support20130415-refresh-trusted-advisor-check'
import { XAmzTargetAWSSupport20130415ResolveCaseRouter } from './x-amz-target-aws-support20130415-resolve-case'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAWSSupport20130415AddAttachmentsToSet:
    XAmzTargetAWSSupport20130415AddAttachmentsToSetRouter,
  XAmzTargetAWSSupport20130415AddCommunicationToCase:
    XAmzTargetAWSSupport20130415AddCommunicationToCaseRouter,
  XAmzTargetAWSSupport20130415CreateCase: XAmzTargetAWSSupport20130415CreateCaseRouter,
  XAmzTargetAWSSupport20130415DescribeAttachment:
    XAmzTargetAWSSupport20130415DescribeAttachmentRouter,
  XAmzTargetAWSSupport20130415DescribeCases: XAmzTargetAWSSupport20130415DescribeCasesRouter,
  XAmzTargetAWSSupport20130415DescribeCommunications:
    XAmzTargetAWSSupport20130415DescribeCommunicationsRouter,
  XAmzTargetAWSSupport20130415DescribeServices: XAmzTargetAWSSupport20130415DescribeServicesRouter,
  XAmzTargetAWSSupport20130415DescribeSeverityLevels:
    XAmzTargetAWSSupport20130415DescribeSeverityLevelsRouter,
  XAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckRefreshStatuses:
    XAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckRefreshStatusesRouter,
  XAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckResult:
    XAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckResultRouter,
  XAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckSummaries:
    XAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckSummariesRouter,
  XAmzTargetAWSSupport20130415DescribeTrustedAdvisorChecks:
    XAmzTargetAWSSupport20130415DescribeTrustedAdvisorChecksRouter,
  XAmzTargetAWSSupport20130415RefreshTrustedAdvisorCheck:
    XAmzTargetAWSSupport20130415RefreshTrustedAdvisorCheckRouter,
  XAmzTargetAWSSupport20130415ResolveCase: XAmzTargetAWSSupport20130415ResolveCaseRouter,
})
