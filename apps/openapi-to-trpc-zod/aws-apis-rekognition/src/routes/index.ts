import { initTRPC } from '@trpc/server'
import { XAmzTargetRekognitionServiceAssociateFacesRouter } from './x-amz-target-rekognition-service-associate-faces'
import { XAmzTargetRekognitionServiceCompareFacesRouter } from './x-amz-target-rekognition-service-compare-faces'
import { XAmzTargetRekognitionServiceCopyProjectVersionRouter } from './x-amz-target-rekognition-service-copy-project-version'
import { XAmzTargetRekognitionServiceCreateCollectionRouter } from './x-amz-target-rekognition-service-create-collection'
import { XAmzTargetRekognitionServiceCreateDatasetRouter } from './x-amz-target-rekognition-service-create-dataset'
import { XAmzTargetRekognitionServiceCreateFaceLivenessSessionRouter } from './x-amz-target-rekognition-service-create-face-liveness-session'
import { XAmzTargetRekognitionServiceCreateProjectRouter } from './x-amz-target-rekognition-service-create-project'
import { XAmzTargetRekognitionServiceCreateProjectVersionRouter } from './x-amz-target-rekognition-service-create-project-version'
import { XAmzTargetRekognitionServiceCreateStreamProcessorRouter } from './x-amz-target-rekognition-service-create-stream-processor'
import { XAmzTargetRekognitionServiceCreateUserRouter } from './x-amz-target-rekognition-service-create-user'
import { XAmzTargetRekognitionServiceDeleteCollectionRouter } from './x-amz-target-rekognition-service-delete-collection'
import { XAmzTargetRekognitionServiceDeleteDatasetRouter } from './x-amz-target-rekognition-service-delete-dataset'
import { XAmzTargetRekognitionServiceDeleteFacesRouter } from './x-amz-target-rekognition-service-delete-faces'
import { XAmzTargetRekognitionServiceDeleteProjectRouter } from './x-amz-target-rekognition-service-delete-project'
import { XAmzTargetRekognitionServiceDeleteProjectPolicyRouter } from './x-amz-target-rekognition-service-delete-project-policy'
import { XAmzTargetRekognitionServiceDeleteProjectVersionRouter } from './x-amz-target-rekognition-service-delete-project-version'
import { XAmzTargetRekognitionServiceDeleteStreamProcessorRouter } from './x-amz-target-rekognition-service-delete-stream-processor'
import { XAmzTargetRekognitionServiceDeleteUserRouter } from './x-amz-target-rekognition-service-delete-user'
import { XAmzTargetRekognitionServiceDescribeCollectionRouter } from './x-amz-target-rekognition-service-describe-collection'
import { XAmzTargetRekognitionServiceDescribeDatasetRouter } from './x-amz-target-rekognition-service-describe-dataset'
import { XAmzTargetRekognitionServiceDescribeProjectVersionsRouter } from './x-amz-target-rekognition-service-describe-project-versions'
import { XAmzTargetRekognitionServiceDescribeProjectsRouter } from './x-amz-target-rekognition-service-describe-projects'
import { XAmzTargetRekognitionServiceDescribeStreamProcessorRouter } from './x-amz-target-rekognition-service-describe-stream-processor'
import { XAmzTargetRekognitionServiceDetectCustomLabelsRouter } from './x-amz-target-rekognition-service-detect-custom-labels'
import { XAmzTargetRekognitionServiceDetectFacesRouter } from './x-amz-target-rekognition-service-detect-faces'
import { XAmzTargetRekognitionServiceDetectLabelsRouter } from './x-amz-target-rekognition-service-detect-labels'
import { XAmzTargetRekognitionServiceDetectModerationLabelsRouter } from './x-amz-target-rekognition-service-detect-moderation-labels'
import { XAmzTargetRekognitionServiceDetectProtectiveEquipmentRouter } from './x-amz-target-rekognition-service-detect-protective-equipment'
import { XAmzTargetRekognitionServiceDetectTextRouter } from './x-amz-target-rekognition-service-detect-text'
import { XAmzTargetRekognitionServiceDisassociateFacesRouter } from './x-amz-target-rekognition-service-disassociate-faces'
import { XAmzTargetRekognitionServiceDistributeDatasetEntriesRouter } from './x-amz-target-rekognition-service-distribute-dataset-entries'
import { XAmzTargetRekognitionServiceGetCelebrityInfoRouter } from './x-amz-target-rekognition-service-get-celebrity-info'
import { XAmzTargetRekognitionServiceGetCelebrityRecognitionRouter } from './x-amz-target-rekognition-service-get-celebrity-recognition'
import { XAmzTargetRekognitionServiceGetContentModerationRouter } from './x-amz-target-rekognition-service-get-content-moderation'
import { XAmzTargetRekognitionServiceGetFaceDetectionRouter } from './x-amz-target-rekognition-service-get-face-detection'
import { XAmzTargetRekognitionServiceGetFaceLivenessSessionResultsRouter } from './x-amz-target-rekognition-service-get-face-liveness-session-results'
import { XAmzTargetRekognitionServiceGetFaceSearchRouter } from './x-amz-target-rekognition-service-get-face-search'
import { XAmzTargetRekognitionServiceGetLabelDetectionRouter } from './x-amz-target-rekognition-service-get-label-detection'
import { XAmzTargetRekognitionServiceGetPersonTrackingRouter } from './x-amz-target-rekognition-service-get-person-tracking'
import { XAmzTargetRekognitionServiceGetSegmentDetectionRouter } from './x-amz-target-rekognition-service-get-segment-detection'
import { XAmzTargetRekognitionServiceGetTextDetectionRouter } from './x-amz-target-rekognition-service-get-text-detection'
import { XAmzTargetRekognitionServiceIndexFacesRouter } from './x-amz-target-rekognition-service-index-faces'
import { XAmzTargetRekognitionServiceListCollectionsRouter } from './x-amz-target-rekognition-service-list-collections'
import { XAmzTargetRekognitionServiceListDatasetEntriesRouter } from './x-amz-target-rekognition-service-list-dataset-entries'
import { XAmzTargetRekognitionServiceListDatasetLabelsRouter } from './x-amz-target-rekognition-service-list-dataset-labels'
import { XAmzTargetRekognitionServiceListFacesRouter } from './x-amz-target-rekognition-service-list-faces'
import { XAmzTargetRekognitionServiceListProjectPoliciesRouter } from './x-amz-target-rekognition-service-list-project-policies'
import { XAmzTargetRekognitionServiceListStreamProcessorsRouter } from './x-amz-target-rekognition-service-list-stream-processors'
import { XAmzTargetRekognitionServiceListTagsForResourceRouter } from './x-amz-target-rekognition-service-list-tags-for-resource'
import { XAmzTargetRekognitionServiceListUsersRouter } from './x-amz-target-rekognition-service-list-users'
import { XAmzTargetRekognitionServicePutProjectPolicyRouter } from './x-amz-target-rekognition-service-put-project-policy'
import { XAmzTargetRekognitionServiceRecognizeCelebritiesRouter } from './x-amz-target-rekognition-service-recognize-celebrities'
import { XAmzTargetRekognitionServiceSearchFacesRouter } from './x-amz-target-rekognition-service-search-faces'
import { XAmzTargetRekognitionServiceSearchFacesByImageRouter } from './x-amz-target-rekognition-service-search-faces-by-image'
import { XAmzTargetRekognitionServiceSearchUsersRouter } from './x-amz-target-rekognition-service-search-users'
import { XAmzTargetRekognitionServiceSearchUsersByImageRouter } from './x-amz-target-rekognition-service-search-users-by-image'
import { XAmzTargetRekognitionServiceStartCelebrityRecognitionRouter } from './x-amz-target-rekognition-service-start-celebrity-recognition'
import { XAmzTargetRekognitionServiceStartContentModerationRouter } from './x-amz-target-rekognition-service-start-content-moderation'
import { XAmzTargetRekognitionServiceStartFaceDetectionRouter } from './x-amz-target-rekognition-service-start-face-detection'
import { XAmzTargetRekognitionServiceStartFaceSearchRouter } from './x-amz-target-rekognition-service-start-face-search'
import { XAmzTargetRekognitionServiceStartLabelDetectionRouter } from './x-amz-target-rekognition-service-start-label-detection'
import { XAmzTargetRekognitionServiceStartPersonTrackingRouter } from './x-amz-target-rekognition-service-start-person-tracking'
import { XAmzTargetRekognitionServiceStartProjectVersionRouter } from './x-amz-target-rekognition-service-start-project-version'
import { XAmzTargetRekognitionServiceStartSegmentDetectionRouter } from './x-amz-target-rekognition-service-start-segment-detection'
import { XAmzTargetRekognitionServiceStartStreamProcessorRouter } from './x-amz-target-rekognition-service-start-stream-processor'
import { XAmzTargetRekognitionServiceStartTextDetectionRouter } from './x-amz-target-rekognition-service-start-text-detection'
import { XAmzTargetRekognitionServiceStopProjectVersionRouter } from './x-amz-target-rekognition-service-stop-project-version'
import { XAmzTargetRekognitionServiceStopStreamProcessorRouter } from './x-amz-target-rekognition-service-stop-stream-processor'
import { XAmzTargetRekognitionServiceTagResourceRouter } from './x-amz-target-rekognition-service-tag-resource'
import { XAmzTargetRekognitionServiceUntagResourceRouter } from './x-amz-target-rekognition-service-untag-resource'
import { XAmzTargetRekognitionServiceUpdateDatasetEntriesRouter } from './x-amz-target-rekognition-service-update-dataset-entries'
import { XAmzTargetRekognitionServiceUpdateStreamProcessorRouter } from './x-amz-target-rekognition-service-update-stream-processor'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetRekognitionServiceAssociateFaces: XAmzTargetRekognitionServiceAssociateFacesRouter,
  XAmzTargetRekognitionServiceCompareFaces: XAmzTargetRekognitionServiceCompareFacesRouter,
  XAmzTargetRekognitionServiceCopyProjectVersion:
    XAmzTargetRekognitionServiceCopyProjectVersionRouter,
  XAmzTargetRekognitionServiceCreateCollection: XAmzTargetRekognitionServiceCreateCollectionRouter,
  XAmzTargetRekognitionServiceCreateDataset: XAmzTargetRekognitionServiceCreateDatasetRouter,
  XAmzTargetRekognitionServiceCreateFaceLivenessSession:
    XAmzTargetRekognitionServiceCreateFaceLivenessSessionRouter,
  XAmzTargetRekognitionServiceCreateProject: XAmzTargetRekognitionServiceCreateProjectRouter,
  XAmzTargetRekognitionServiceCreateProjectVersion:
    XAmzTargetRekognitionServiceCreateProjectVersionRouter,
  XAmzTargetRekognitionServiceCreateStreamProcessor:
    XAmzTargetRekognitionServiceCreateStreamProcessorRouter,
  XAmzTargetRekognitionServiceCreateUser: XAmzTargetRekognitionServiceCreateUserRouter,
  XAmzTargetRekognitionServiceDeleteCollection: XAmzTargetRekognitionServiceDeleteCollectionRouter,
  XAmzTargetRekognitionServiceDeleteDataset: XAmzTargetRekognitionServiceDeleteDatasetRouter,
  XAmzTargetRekognitionServiceDeleteFaces: XAmzTargetRekognitionServiceDeleteFacesRouter,
  XAmzTargetRekognitionServiceDeleteProject: XAmzTargetRekognitionServiceDeleteProjectRouter,
  XAmzTargetRekognitionServiceDeleteProjectPolicy:
    XAmzTargetRekognitionServiceDeleteProjectPolicyRouter,
  XAmzTargetRekognitionServiceDeleteProjectVersion:
    XAmzTargetRekognitionServiceDeleteProjectVersionRouter,
  XAmzTargetRekognitionServiceDeleteStreamProcessor:
    XAmzTargetRekognitionServiceDeleteStreamProcessorRouter,
  XAmzTargetRekognitionServiceDeleteUser: XAmzTargetRekognitionServiceDeleteUserRouter,
  XAmzTargetRekognitionServiceDescribeCollection:
    XAmzTargetRekognitionServiceDescribeCollectionRouter,
  XAmzTargetRekognitionServiceDescribeDataset: XAmzTargetRekognitionServiceDescribeDatasetRouter,
  XAmzTargetRekognitionServiceDescribeProjectVersions:
    XAmzTargetRekognitionServiceDescribeProjectVersionsRouter,
  XAmzTargetRekognitionServiceDescribeProjects: XAmzTargetRekognitionServiceDescribeProjectsRouter,
  XAmzTargetRekognitionServiceDescribeStreamProcessor:
    XAmzTargetRekognitionServiceDescribeStreamProcessorRouter,
  XAmzTargetRekognitionServiceDetectCustomLabels:
    XAmzTargetRekognitionServiceDetectCustomLabelsRouter,
  XAmzTargetRekognitionServiceDetectFaces: XAmzTargetRekognitionServiceDetectFacesRouter,
  XAmzTargetRekognitionServiceDetectLabels: XAmzTargetRekognitionServiceDetectLabelsRouter,
  XAmzTargetRekognitionServiceDetectModerationLabels:
    XAmzTargetRekognitionServiceDetectModerationLabelsRouter,
  XAmzTargetRekognitionServiceDetectProtectiveEquipment:
    XAmzTargetRekognitionServiceDetectProtectiveEquipmentRouter,
  XAmzTargetRekognitionServiceDetectText: XAmzTargetRekognitionServiceDetectTextRouter,
  XAmzTargetRekognitionServiceDisassociateFaces:
    XAmzTargetRekognitionServiceDisassociateFacesRouter,
  XAmzTargetRekognitionServiceDistributeDatasetEntries:
    XAmzTargetRekognitionServiceDistributeDatasetEntriesRouter,
  XAmzTargetRekognitionServiceGetCelebrityInfo: XAmzTargetRekognitionServiceGetCelebrityInfoRouter,
  XAmzTargetRekognitionServiceGetCelebrityRecognition:
    XAmzTargetRekognitionServiceGetCelebrityRecognitionRouter,
  XAmzTargetRekognitionServiceGetContentModeration:
    XAmzTargetRekognitionServiceGetContentModerationRouter,
  XAmzTargetRekognitionServiceGetFaceDetection: XAmzTargetRekognitionServiceGetFaceDetectionRouter,
  XAmzTargetRekognitionServiceGetFaceLivenessSessionResults:
    XAmzTargetRekognitionServiceGetFaceLivenessSessionResultsRouter,
  XAmzTargetRekognitionServiceGetFaceSearch: XAmzTargetRekognitionServiceGetFaceSearchRouter,
  XAmzTargetRekognitionServiceGetLabelDetection:
    XAmzTargetRekognitionServiceGetLabelDetectionRouter,
  XAmzTargetRekognitionServiceGetPersonTracking:
    XAmzTargetRekognitionServiceGetPersonTrackingRouter,
  XAmzTargetRekognitionServiceGetSegmentDetection:
    XAmzTargetRekognitionServiceGetSegmentDetectionRouter,
  XAmzTargetRekognitionServiceGetTextDetection: XAmzTargetRekognitionServiceGetTextDetectionRouter,
  XAmzTargetRekognitionServiceIndexFaces: XAmzTargetRekognitionServiceIndexFacesRouter,
  XAmzTargetRekognitionServiceListCollections: XAmzTargetRekognitionServiceListCollectionsRouter,
  XAmzTargetRekognitionServiceListDatasetEntries:
    XAmzTargetRekognitionServiceListDatasetEntriesRouter,
  XAmzTargetRekognitionServiceListDatasetLabels:
    XAmzTargetRekognitionServiceListDatasetLabelsRouter,
  XAmzTargetRekognitionServiceListFaces: XAmzTargetRekognitionServiceListFacesRouter,
  XAmzTargetRekognitionServiceListProjectPolicies:
    XAmzTargetRekognitionServiceListProjectPoliciesRouter,
  XAmzTargetRekognitionServiceListStreamProcessors:
    XAmzTargetRekognitionServiceListStreamProcessorsRouter,
  XAmzTargetRekognitionServiceListTagsForResource:
    XAmzTargetRekognitionServiceListTagsForResourceRouter,
  XAmzTargetRekognitionServiceListUsers: XAmzTargetRekognitionServiceListUsersRouter,
  XAmzTargetRekognitionServicePutProjectPolicy: XAmzTargetRekognitionServicePutProjectPolicyRouter,
  XAmzTargetRekognitionServiceRecognizeCelebrities:
    XAmzTargetRekognitionServiceRecognizeCelebritiesRouter,
  XAmzTargetRekognitionServiceSearchFaces: XAmzTargetRekognitionServiceSearchFacesRouter,
  XAmzTargetRekognitionServiceSearchFacesByImage:
    XAmzTargetRekognitionServiceSearchFacesByImageRouter,
  XAmzTargetRekognitionServiceSearchUsers: XAmzTargetRekognitionServiceSearchUsersRouter,
  XAmzTargetRekognitionServiceSearchUsersByImage:
    XAmzTargetRekognitionServiceSearchUsersByImageRouter,
  XAmzTargetRekognitionServiceStartCelebrityRecognition:
    XAmzTargetRekognitionServiceStartCelebrityRecognitionRouter,
  XAmzTargetRekognitionServiceStartContentModeration:
    XAmzTargetRekognitionServiceStartContentModerationRouter,
  XAmzTargetRekognitionServiceStartFaceDetection:
    XAmzTargetRekognitionServiceStartFaceDetectionRouter,
  XAmzTargetRekognitionServiceStartFaceSearch: XAmzTargetRekognitionServiceStartFaceSearchRouter,
  XAmzTargetRekognitionServiceStartLabelDetection:
    XAmzTargetRekognitionServiceStartLabelDetectionRouter,
  XAmzTargetRekognitionServiceStartPersonTracking:
    XAmzTargetRekognitionServiceStartPersonTrackingRouter,
  XAmzTargetRekognitionServiceStartProjectVersion:
    XAmzTargetRekognitionServiceStartProjectVersionRouter,
  XAmzTargetRekognitionServiceStartSegmentDetection:
    XAmzTargetRekognitionServiceStartSegmentDetectionRouter,
  XAmzTargetRekognitionServiceStartStreamProcessor:
    XAmzTargetRekognitionServiceStartStreamProcessorRouter,
  XAmzTargetRekognitionServiceStartTextDetection:
    XAmzTargetRekognitionServiceStartTextDetectionRouter,
  XAmzTargetRekognitionServiceStopProjectVersion:
    XAmzTargetRekognitionServiceStopProjectVersionRouter,
  XAmzTargetRekognitionServiceStopStreamProcessor:
    XAmzTargetRekognitionServiceStopStreamProcessorRouter,
  XAmzTargetRekognitionServiceTagResource: XAmzTargetRekognitionServiceTagResourceRouter,
  XAmzTargetRekognitionServiceUntagResource: XAmzTargetRekognitionServiceUntagResourceRouter,
  XAmzTargetRekognitionServiceUpdateDatasetEntries:
    XAmzTargetRekognitionServiceUpdateDatasetEntriesRouter,
  XAmzTargetRekognitionServiceUpdateStreamProcessor:
    XAmzTargetRekognitionServiceUpdateStreamProcessorRouter,
})
