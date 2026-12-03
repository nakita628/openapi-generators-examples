import { initTRPC } from '@trpc/server'
import { XAmzTargetAWSKendraFrontendServiceAssociateEntitiesToExperienceRouter } from './x-amz-target-aws-kendra-frontend-service-associate-entities-to-experience'
import { XAmzTargetAWSKendraFrontendServiceAssociatePersonasToEntitiesRouter } from './x-amz-target-aws-kendra-frontend-service-associate-personas-to-entities'
import { XAmzTargetAWSKendraFrontendServiceBatchDeleteDocumentRouter } from './x-amz-target-aws-kendra-frontend-service-batch-delete-document'
import { XAmzTargetAWSKendraFrontendServiceBatchDeleteFeaturedResultsSetRouter } from './x-amz-target-aws-kendra-frontend-service-batch-delete-featured-results-set'
import { XAmzTargetAWSKendraFrontendServiceBatchGetDocumentStatusRouter } from './x-amz-target-aws-kendra-frontend-service-batch-get-document-status'
import { XAmzTargetAWSKendraFrontendServiceBatchPutDocumentRouter } from './x-amz-target-aws-kendra-frontend-service-batch-put-document'
import { XAmzTargetAWSKendraFrontendServiceClearQuerySuggestionsRouter } from './x-amz-target-aws-kendra-frontend-service-clear-query-suggestions'
import { XAmzTargetAWSKendraFrontendServiceCreateAccessControlConfigurationRouter } from './x-amz-target-aws-kendra-frontend-service-create-access-control-configuration'
import { XAmzTargetAWSKendraFrontendServiceCreateDataSourceRouter } from './x-amz-target-aws-kendra-frontend-service-create-data-source'
import { XAmzTargetAWSKendraFrontendServiceCreateExperienceRouter } from './x-amz-target-aws-kendra-frontend-service-create-experience'
import { XAmzTargetAWSKendraFrontendServiceCreateFaqRouter } from './x-amz-target-aws-kendra-frontend-service-create-faq'
import { XAmzTargetAWSKendraFrontendServiceCreateFeaturedResultsSetRouter } from './x-amz-target-aws-kendra-frontend-service-create-featured-results-set'
import { XAmzTargetAWSKendraFrontendServiceCreateIndexRouter } from './x-amz-target-aws-kendra-frontend-service-create-index'
import { XAmzTargetAWSKendraFrontendServiceCreateQuerySuggestionsBlockListRouter } from './x-amz-target-aws-kendra-frontend-service-create-query-suggestions-block-list'
import { XAmzTargetAWSKendraFrontendServiceCreateThesaurusRouter } from './x-amz-target-aws-kendra-frontend-service-create-thesaurus'
import { XAmzTargetAWSKendraFrontendServiceDeleteAccessControlConfigurationRouter } from './x-amz-target-aws-kendra-frontend-service-delete-access-control-configuration'
import { XAmzTargetAWSKendraFrontendServiceDeleteDataSourceRouter } from './x-amz-target-aws-kendra-frontend-service-delete-data-source'
import { XAmzTargetAWSKendraFrontendServiceDeleteExperienceRouter } from './x-amz-target-aws-kendra-frontend-service-delete-experience'
import { XAmzTargetAWSKendraFrontendServiceDeleteFaqRouter } from './x-amz-target-aws-kendra-frontend-service-delete-faq'
import { XAmzTargetAWSKendraFrontendServiceDeleteIndexRouter } from './x-amz-target-aws-kendra-frontend-service-delete-index'
import { XAmzTargetAWSKendraFrontendServiceDeletePrincipalMappingRouter } from './x-amz-target-aws-kendra-frontend-service-delete-principal-mapping'
import { XAmzTargetAWSKendraFrontendServiceDeleteQuerySuggestionsBlockListRouter } from './x-amz-target-aws-kendra-frontend-service-delete-query-suggestions-block-list'
import { XAmzTargetAWSKendraFrontendServiceDeleteThesaurusRouter } from './x-amz-target-aws-kendra-frontend-service-delete-thesaurus'
import { XAmzTargetAWSKendraFrontendServiceDescribeAccessControlConfigurationRouter } from './x-amz-target-aws-kendra-frontend-service-describe-access-control-configuration'
import { XAmzTargetAWSKendraFrontendServiceDescribeDataSourceRouter } from './x-amz-target-aws-kendra-frontend-service-describe-data-source'
import { XAmzTargetAWSKendraFrontendServiceDescribeExperienceRouter } from './x-amz-target-aws-kendra-frontend-service-describe-experience'
import { XAmzTargetAWSKendraFrontendServiceDescribeFaqRouter } from './x-amz-target-aws-kendra-frontend-service-describe-faq'
import { XAmzTargetAWSKendraFrontendServiceDescribeFeaturedResultsSetRouter } from './x-amz-target-aws-kendra-frontend-service-describe-featured-results-set'
import { XAmzTargetAWSKendraFrontendServiceDescribeIndexRouter } from './x-amz-target-aws-kendra-frontend-service-describe-index'
import { XAmzTargetAWSKendraFrontendServiceDescribePrincipalMappingRouter } from './x-amz-target-aws-kendra-frontend-service-describe-principal-mapping'
import { XAmzTargetAWSKendraFrontendServiceDescribeQuerySuggestionsBlockListRouter } from './x-amz-target-aws-kendra-frontend-service-describe-query-suggestions-block-list'
import { XAmzTargetAWSKendraFrontendServiceDescribeQuerySuggestionsConfigRouter } from './x-amz-target-aws-kendra-frontend-service-describe-query-suggestions-config'
import { XAmzTargetAWSKendraFrontendServiceDescribeThesaurusRouter } from './x-amz-target-aws-kendra-frontend-service-describe-thesaurus'
import { XAmzTargetAWSKendraFrontendServiceDisassociateEntitiesFromExperienceRouter } from './x-amz-target-aws-kendra-frontend-service-disassociate-entities-from-experience'
import { XAmzTargetAWSKendraFrontendServiceDisassociatePersonasFromEntitiesRouter } from './x-amz-target-aws-kendra-frontend-service-disassociate-personas-from-entities'
import { XAmzTargetAWSKendraFrontendServiceGetQuerySuggestionsRouter } from './x-amz-target-aws-kendra-frontend-service-get-query-suggestions'
import { XAmzTargetAWSKendraFrontendServiceGetSnapshotsRouter } from './x-amz-target-aws-kendra-frontend-service-get-snapshots'
import { XAmzTargetAWSKendraFrontendServiceListAccessControlConfigurationsRouter } from './x-amz-target-aws-kendra-frontend-service-list-access-control-configurations'
import { XAmzTargetAWSKendraFrontendServiceListDataSourceSyncJobsRouter } from './x-amz-target-aws-kendra-frontend-service-list-data-source-sync-jobs'
import { XAmzTargetAWSKendraFrontendServiceListDataSourcesRouter } from './x-amz-target-aws-kendra-frontend-service-list-data-sources'
import { XAmzTargetAWSKendraFrontendServiceListEntityPersonasRouter } from './x-amz-target-aws-kendra-frontend-service-list-entity-personas'
import { XAmzTargetAWSKendraFrontendServiceListExperienceEntitiesRouter } from './x-amz-target-aws-kendra-frontend-service-list-experience-entities'
import { XAmzTargetAWSKendraFrontendServiceListExperiencesRouter } from './x-amz-target-aws-kendra-frontend-service-list-experiences'
import { XAmzTargetAWSKendraFrontendServiceListFaqsRouter } from './x-amz-target-aws-kendra-frontend-service-list-faqs'
import { XAmzTargetAWSKendraFrontendServiceListFeaturedResultsSetsRouter } from './x-amz-target-aws-kendra-frontend-service-list-featured-results-sets'
import { XAmzTargetAWSKendraFrontendServiceListGroupsOlderThanOrderingIdRouter } from './x-amz-target-aws-kendra-frontend-service-list-groups-older-than-ordering-id'
import { XAmzTargetAWSKendraFrontendServiceListIndicesRouter } from './x-amz-target-aws-kendra-frontend-service-list-indices'
import { XAmzTargetAWSKendraFrontendServiceListQuerySuggestionsBlockListsRouter } from './x-amz-target-aws-kendra-frontend-service-list-query-suggestions-block-lists'
import { XAmzTargetAWSKendraFrontendServiceListTagsForResourceRouter } from './x-amz-target-aws-kendra-frontend-service-list-tags-for-resource'
import { XAmzTargetAWSKendraFrontendServiceListThesauriRouter } from './x-amz-target-aws-kendra-frontend-service-list-thesauri'
import { XAmzTargetAWSKendraFrontendServicePutPrincipalMappingRouter } from './x-amz-target-aws-kendra-frontend-service-put-principal-mapping'
import { XAmzTargetAWSKendraFrontendServiceQueryRouter } from './x-amz-target-aws-kendra-frontend-service-query'
import { XAmzTargetAWSKendraFrontendServiceStartDataSourceSyncJobRouter } from './x-amz-target-aws-kendra-frontend-service-start-data-source-sync-job'
import { XAmzTargetAWSKendraFrontendServiceStopDataSourceSyncJobRouter } from './x-amz-target-aws-kendra-frontend-service-stop-data-source-sync-job'
import { XAmzTargetAWSKendraFrontendServiceSubmitFeedbackRouter } from './x-amz-target-aws-kendra-frontend-service-submit-feedback'
import { XAmzTargetAWSKendraFrontendServiceTagResourceRouter } from './x-amz-target-aws-kendra-frontend-service-tag-resource'
import { XAmzTargetAWSKendraFrontendServiceUntagResourceRouter } from './x-amz-target-aws-kendra-frontend-service-untag-resource'
import { XAmzTargetAWSKendraFrontendServiceUpdateAccessControlConfigurationRouter } from './x-amz-target-aws-kendra-frontend-service-update-access-control-configuration'
import { XAmzTargetAWSKendraFrontendServiceUpdateDataSourceRouter } from './x-amz-target-aws-kendra-frontend-service-update-data-source'
import { XAmzTargetAWSKendraFrontendServiceUpdateExperienceRouter } from './x-amz-target-aws-kendra-frontend-service-update-experience'
import { XAmzTargetAWSKendraFrontendServiceUpdateFeaturedResultsSetRouter } from './x-amz-target-aws-kendra-frontend-service-update-featured-results-set'
import { XAmzTargetAWSKendraFrontendServiceUpdateIndexRouter } from './x-amz-target-aws-kendra-frontend-service-update-index'
import { XAmzTargetAWSKendraFrontendServiceUpdateQuerySuggestionsBlockListRouter } from './x-amz-target-aws-kendra-frontend-service-update-query-suggestions-block-list'
import { XAmzTargetAWSKendraFrontendServiceUpdateQuerySuggestionsConfigRouter } from './x-amz-target-aws-kendra-frontend-service-update-query-suggestions-config'
import { XAmzTargetAWSKendraFrontendServiceUpdateThesaurusRouter } from './x-amz-target-aws-kendra-frontend-service-update-thesaurus'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAWSKendraFrontendServiceAssociateEntitiesToExperience:
    XAmzTargetAWSKendraFrontendServiceAssociateEntitiesToExperienceRouter,
  XAmzTargetAWSKendraFrontendServiceAssociatePersonasToEntities:
    XAmzTargetAWSKendraFrontendServiceAssociatePersonasToEntitiesRouter,
  XAmzTargetAWSKendraFrontendServiceBatchDeleteDocument:
    XAmzTargetAWSKendraFrontendServiceBatchDeleteDocumentRouter,
  XAmzTargetAWSKendraFrontendServiceBatchDeleteFeaturedResultsSet:
    XAmzTargetAWSKendraFrontendServiceBatchDeleteFeaturedResultsSetRouter,
  XAmzTargetAWSKendraFrontendServiceBatchGetDocumentStatus:
    XAmzTargetAWSKendraFrontendServiceBatchGetDocumentStatusRouter,
  XAmzTargetAWSKendraFrontendServiceBatchPutDocument:
    XAmzTargetAWSKendraFrontendServiceBatchPutDocumentRouter,
  XAmzTargetAWSKendraFrontendServiceClearQuerySuggestions:
    XAmzTargetAWSKendraFrontendServiceClearQuerySuggestionsRouter,
  XAmzTargetAWSKendraFrontendServiceCreateAccessControlConfiguration:
    XAmzTargetAWSKendraFrontendServiceCreateAccessControlConfigurationRouter,
  XAmzTargetAWSKendraFrontendServiceCreateDataSource:
    XAmzTargetAWSKendraFrontendServiceCreateDataSourceRouter,
  XAmzTargetAWSKendraFrontendServiceCreateExperience:
    XAmzTargetAWSKendraFrontendServiceCreateExperienceRouter,
  XAmzTargetAWSKendraFrontendServiceCreateFaq: XAmzTargetAWSKendraFrontendServiceCreateFaqRouter,
  XAmzTargetAWSKendraFrontendServiceCreateFeaturedResultsSet:
    XAmzTargetAWSKendraFrontendServiceCreateFeaturedResultsSetRouter,
  XAmzTargetAWSKendraFrontendServiceCreateIndex:
    XAmzTargetAWSKendraFrontendServiceCreateIndexRouter,
  XAmzTargetAWSKendraFrontendServiceCreateQuerySuggestionsBlockList:
    XAmzTargetAWSKendraFrontendServiceCreateQuerySuggestionsBlockListRouter,
  XAmzTargetAWSKendraFrontendServiceCreateThesaurus:
    XAmzTargetAWSKendraFrontendServiceCreateThesaurusRouter,
  XAmzTargetAWSKendraFrontendServiceDeleteAccessControlConfiguration:
    XAmzTargetAWSKendraFrontendServiceDeleteAccessControlConfigurationRouter,
  XAmzTargetAWSKendraFrontendServiceDeleteDataSource:
    XAmzTargetAWSKendraFrontendServiceDeleteDataSourceRouter,
  XAmzTargetAWSKendraFrontendServiceDeleteExperience:
    XAmzTargetAWSKendraFrontendServiceDeleteExperienceRouter,
  XAmzTargetAWSKendraFrontendServiceDeleteFaq: XAmzTargetAWSKendraFrontendServiceDeleteFaqRouter,
  XAmzTargetAWSKendraFrontendServiceDeleteIndex:
    XAmzTargetAWSKendraFrontendServiceDeleteIndexRouter,
  XAmzTargetAWSKendraFrontendServiceDeletePrincipalMapping:
    XAmzTargetAWSKendraFrontendServiceDeletePrincipalMappingRouter,
  XAmzTargetAWSKendraFrontendServiceDeleteQuerySuggestionsBlockList:
    XAmzTargetAWSKendraFrontendServiceDeleteQuerySuggestionsBlockListRouter,
  XAmzTargetAWSKendraFrontendServiceDeleteThesaurus:
    XAmzTargetAWSKendraFrontendServiceDeleteThesaurusRouter,
  XAmzTargetAWSKendraFrontendServiceDescribeAccessControlConfiguration:
    XAmzTargetAWSKendraFrontendServiceDescribeAccessControlConfigurationRouter,
  XAmzTargetAWSKendraFrontendServiceDescribeDataSource:
    XAmzTargetAWSKendraFrontendServiceDescribeDataSourceRouter,
  XAmzTargetAWSKendraFrontendServiceDescribeExperience:
    XAmzTargetAWSKendraFrontendServiceDescribeExperienceRouter,
  XAmzTargetAWSKendraFrontendServiceDescribeFaq:
    XAmzTargetAWSKendraFrontendServiceDescribeFaqRouter,
  XAmzTargetAWSKendraFrontendServiceDescribeFeaturedResultsSet:
    XAmzTargetAWSKendraFrontendServiceDescribeFeaturedResultsSetRouter,
  XAmzTargetAWSKendraFrontendServiceDescribeIndex:
    XAmzTargetAWSKendraFrontendServiceDescribeIndexRouter,
  XAmzTargetAWSKendraFrontendServiceDescribePrincipalMapping:
    XAmzTargetAWSKendraFrontendServiceDescribePrincipalMappingRouter,
  XAmzTargetAWSKendraFrontendServiceDescribeQuerySuggestionsBlockList:
    XAmzTargetAWSKendraFrontendServiceDescribeQuerySuggestionsBlockListRouter,
  XAmzTargetAWSKendraFrontendServiceDescribeQuerySuggestionsConfig:
    XAmzTargetAWSKendraFrontendServiceDescribeQuerySuggestionsConfigRouter,
  XAmzTargetAWSKendraFrontendServiceDescribeThesaurus:
    XAmzTargetAWSKendraFrontendServiceDescribeThesaurusRouter,
  XAmzTargetAWSKendraFrontendServiceDisassociateEntitiesFromExperience:
    XAmzTargetAWSKendraFrontendServiceDisassociateEntitiesFromExperienceRouter,
  XAmzTargetAWSKendraFrontendServiceDisassociatePersonasFromEntities:
    XAmzTargetAWSKendraFrontendServiceDisassociatePersonasFromEntitiesRouter,
  XAmzTargetAWSKendraFrontendServiceGetQuerySuggestions:
    XAmzTargetAWSKendraFrontendServiceGetQuerySuggestionsRouter,
  XAmzTargetAWSKendraFrontendServiceGetSnapshots:
    XAmzTargetAWSKendraFrontendServiceGetSnapshotsRouter,
  XAmzTargetAWSKendraFrontendServiceListAccessControlConfigurations:
    XAmzTargetAWSKendraFrontendServiceListAccessControlConfigurationsRouter,
  XAmzTargetAWSKendraFrontendServiceListDataSourceSyncJobs:
    XAmzTargetAWSKendraFrontendServiceListDataSourceSyncJobsRouter,
  XAmzTargetAWSKendraFrontendServiceListDataSources:
    XAmzTargetAWSKendraFrontendServiceListDataSourcesRouter,
  XAmzTargetAWSKendraFrontendServiceListEntityPersonas:
    XAmzTargetAWSKendraFrontendServiceListEntityPersonasRouter,
  XAmzTargetAWSKendraFrontendServiceListExperienceEntities:
    XAmzTargetAWSKendraFrontendServiceListExperienceEntitiesRouter,
  XAmzTargetAWSKendraFrontendServiceListExperiences:
    XAmzTargetAWSKendraFrontendServiceListExperiencesRouter,
  XAmzTargetAWSKendraFrontendServiceListFaqs: XAmzTargetAWSKendraFrontendServiceListFaqsRouter,
  XAmzTargetAWSKendraFrontendServiceListFeaturedResultsSets:
    XAmzTargetAWSKendraFrontendServiceListFeaturedResultsSetsRouter,
  XAmzTargetAWSKendraFrontendServiceListGroupsOlderThanOrderingId:
    XAmzTargetAWSKendraFrontendServiceListGroupsOlderThanOrderingIdRouter,
  XAmzTargetAWSKendraFrontendServiceListIndices:
    XAmzTargetAWSKendraFrontendServiceListIndicesRouter,
  XAmzTargetAWSKendraFrontendServiceListQuerySuggestionsBlockLists:
    XAmzTargetAWSKendraFrontendServiceListQuerySuggestionsBlockListsRouter,
  XAmzTargetAWSKendraFrontendServiceListTagsForResource:
    XAmzTargetAWSKendraFrontendServiceListTagsForResourceRouter,
  XAmzTargetAWSKendraFrontendServiceListThesauri:
    XAmzTargetAWSKendraFrontendServiceListThesauriRouter,
  XAmzTargetAWSKendraFrontendServicePutPrincipalMapping:
    XAmzTargetAWSKendraFrontendServicePutPrincipalMappingRouter,
  XAmzTargetAWSKendraFrontendServiceQuery: XAmzTargetAWSKendraFrontendServiceQueryRouter,
  XAmzTargetAWSKendraFrontendServiceStartDataSourceSyncJob:
    XAmzTargetAWSKendraFrontendServiceStartDataSourceSyncJobRouter,
  XAmzTargetAWSKendraFrontendServiceStopDataSourceSyncJob:
    XAmzTargetAWSKendraFrontendServiceStopDataSourceSyncJobRouter,
  XAmzTargetAWSKendraFrontendServiceSubmitFeedback:
    XAmzTargetAWSKendraFrontendServiceSubmitFeedbackRouter,
  XAmzTargetAWSKendraFrontendServiceTagResource:
    XAmzTargetAWSKendraFrontendServiceTagResourceRouter,
  XAmzTargetAWSKendraFrontendServiceUntagResource:
    XAmzTargetAWSKendraFrontendServiceUntagResourceRouter,
  XAmzTargetAWSKendraFrontendServiceUpdateAccessControlConfiguration:
    XAmzTargetAWSKendraFrontendServiceUpdateAccessControlConfigurationRouter,
  XAmzTargetAWSKendraFrontendServiceUpdateDataSource:
    XAmzTargetAWSKendraFrontendServiceUpdateDataSourceRouter,
  XAmzTargetAWSKendraFrontendServiceUpdateExperience:
    XAmzTargetAWSKendraFrontendServiceUpdateExperienceRouter,
  XAmzTargetAWSKendraFrontendServiceUpdateFeaturedResultsSet:
    XAmzTargetAWSKendraFrontendServiceUpdateFeaturedResultsSetRouter,
  XAmzTargetAWSKendraFrontendServiceUpdateIndex:
    XAmzTargetAWSKendraFrontendServiceUpdateIndexRouter,
  XAmzTargetAWSKendraFrontendServiceUpdateQuerySuggestionsBlockList:
    XAmzTargetAWSKendraFrontendServiceUpdateQuerySuggestionsBlockListRouter,
  XAmzTargetAWSKendraFrontendServiceUpdateQuerySuggestionsConfig:
    XAmzTargetAWSKendraFrontendServiceUpdateQuerySuggestionsConfigRouter,
  XAmzTargetAWSKendraFrontendServiceUpdateThesaurus:
    XAmzTargetAWSKendraFrontendServiceUpdateThesaurusRouter,
})
