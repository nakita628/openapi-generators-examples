import { initTRPC } from '@trpc/server'
import { XAmzTargetKinesisAnalytics20150814AddApplicationCloudWatchLoggingOptionRouter } from './x-amz-target-kinesis-analytics20150814-add-application-cloud-watch-logging-option'
import { XAmzTargetKinesisAnalytics20150814AddApplicationInputRouter } from './x-amz-target-kinesis-analytics20150814-add-application-input'
import { XAmzTargetKinesisAnalytics20150814AddApplicationInputProcessingConfigurationRouter } from './x-amz-target-kinesis-analytics20150814-add-application-input-processing-configuration'
import { XAmzTargetKinesisAnalytics20150814AddApplicationOutputRouter } from './x-amz-target-kinesis-analytics20150814-add-application-output'
import { XAmzTargetKinesisAnalytics20150814AddApplicationReferenceDataSourceRouter } from './x-amz-target-kinesis-analytics20150814-add-application-reference-data-source'
import { XAmzTargetKinesisAnalytics20150814CreateApplicationRouter } from './x-amz-target-kinesis-analytics20150814-create-application'
import { XAmzTargetKinesisAnalytics20150814DeleteApplicationRouter } from './x-amz-target-kinesis-analytics20150814-delete-application'
import { XAmzTargetKinesisAnalytics20150814DeleteApplicationCloudWatchLoggingOptionRouter } from './x-amz-target-kinesis-analytics20150814-delete-application-cloud-watch-logging-option'
import { XAmzTargetKinesisAnalytics20150814DeleteApplicationInputProcessingConfigurationRouter } from './x-amz-target-kinesis-analytics20150814-delete-application-input-processing-configuration'
import { XAmzTargetKinesisAnalytics20150814DeleteApplicationOutputRouter } from './x-amz-target-kinesis-analytics20150814-delete-application-output'
import { XAmzTargetKinesisAnalytics20150814DeleteApplicationReferenceDataSourceRouter } from './x-amz-target-kinesis-analytics20150814-delete-application-reference-data-source'
import { XAmzTargetKinesisAnalytics20150814DescribeApplicationRouter } from './x-amz-target-kinesis-analytics20150814-describe-application'
import { XAmzTargetKinesisAnalytics20150814DiscoverInputSchemaRouter } from './x-amz-target-kinesis-analytics20150814-discover-input-schema'
import { XAmzTargetKinesisAnalytics20150814ListApplicationsRouter } from './x-amz-target-kinesis-analytics20150814-list-applications'
import { XAmzTargetKinesisAnalytics20150814ListTagsForResourceRouter } from './x-amz-target-kinesis-analytics20150814-list-tags-for-resource'
import { XAmzTargetKinesisAnalytics20150814StartApplicationRouter } from './x-amz-target-kinesis-analytics20150814-start-application'
import { XAmzTargetKinesisAnalytics20150814StopApplicationRouter } from './x-amz-target-kinesis-analytics20150814-stop-application'
import { XAmzTargetKinesisAnalytics20150814TagResourceRouter } from './x-amz-target-kinesis-analytics20150814-tag-resource'
import { XAmzTargetKinesisAnalytics20150814UntagResourceRouter } from './x-amz-target-kinesis-analytics20150814-untag-resource'
import { XAmzTargetKinesisAnalytics20150814UpdateApplicationRouter } from './x-amz-target-kinesis-analytics20150814-update-application'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetKinesisAnalytics20150814AddApplicationCloudWatchLoggingOption:
    XAmzTargetKinesisAnalytics20150814AddApplicationCloudWatchLoggingOptionRouter,
  XAmzTargetKinesisAnalytics20150814AddApplicationInput:
    XAmzTargetKinesisAnalytics20150814AddApplicationInputRouter,
  XAmzTargetKinesisAnalytics20150814AddApplicationInputProcessingConfiguration:
    XAmzTargetKinesisAnalytics20150814AddApplicationInputProcessingConfigurationRouter,
  XAmzTargetKinesisAnalytics20150814AddApplicationOutput:
    XAmzTargetKinesisAnalytics20150814AddApplicationOutputRouter,
  XAmzTargetKinesisAnalytics20150814AddApplicationReferenceDataSource:
    XAmzTargetKinesisAnalytics20150814AddApplicationReferenceDataSourceRouter,
  XAmzTargetKinesisAnalytics20150814CreateApplication:
    XAmzTargetKinesisAnalytics20150814CreateApplicationRouter,
  XAmzTargetKinesisAnalytics20150814DeleteApplication:
    XAmzTargetKinesisAnalytics20150814DeleteApplicationRouter,
  XAmzTargetKinesisAnalytics20150814DeleteApplicationCloudWatchLoggingOption:
    XAmzTargetKinesisAnalytics20150814DeleteApplicationCloudWatchLoggingOptionRouter,
  XAmzTargetKinesisAnalytics20150814DeleteApplicationInputProcessingConfiguration:
    XAmzTargetKinesisAnalytics20150814DeleteApplicationInputProcessingConfigurationRouter,
  XAmzTargetKinesisAnalytics20150814DeleteApplicationOutput:
    XAmzTargetKinesisAnalytics20150814DeleteApplicationOutputRouter,
  XAmzTargetKinesisAnalytics20150814DeleteApplicationReferenceDataSource:
    XAmzTargetKinesisAnalytics20150814DeleteApplicationReferenceDataSourceRouter,
  XAmzTargetKinesisAnalytics20150814DescribeApplication:
    XAmzTargetKinesisAnalytics20150814DescribeApplicationRouter,
  XAmzTargetKinesisAnalytics20150814DiscoverInputSchema:
    XAmzTargetKinesisAnalytics20150814DiscoverInputSchemaRouter,
  XAmzTargetKinesisAnalytics20150814ListApplications:
    XAmzTargetKinesisAnalytics20150814ListApplicationsRouter,
  XAmzTargetKinesisAnalytics20150814ListTagsForResource:
    XAmzTargetKinesisAnalytics20150814ListTagsForResourceRouter,
  XAmzTargetKinesisAnalytics20150814StartApplication:
    XAmzTargetKinesisAnalytics20150814StartApplicationRouter,
  XAmzTargetKinesisAnalytics20150814StopApplication:
    XAmzTargetKinesisAnalytics20150814StopApplicationRouter,
  XAmzTargetKinesisAnalytics20150814TagResource:
    XAmzTargetKinesisAnalytics20150814TagResourceRouter,
  XAmzTargetKinesisAnalytics20150814UntagResource:
    XAmzTargetKinesisAnalytics20150814UntagResourceRouter,
  XAmzTargetKinesisAnalytics20150814UpdateApplication:
    XAmzTargetKinesisAnalytics20150814UpdateApplicationRouter,
})
