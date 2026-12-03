import { initTRPC } from '@trpc/server'
import { XAmzTargetSpencerFrontendServiceBatchCheckLayerAvailabilityRouter } from './x-amz-target-spencer-frontend-service-batch-check-layer-availability'
import { XAmzTargetSpencerFrontendServiceBatchDeleteImageRouter } from './x-amz-target-spencer-frontend-service-batch-delete-image'
import { XAmzTargetSpencerFrontendServiceCompleteLayerUploadRouter } from './x-amz-target-spencer-frontend-service-complete-layer-upload'
import { XAmzTargetSpencerFrontendServiceCreateRepositoryRouter } from './x-amz-target-spencer-frontend-service-create-repository'
import { XAmzTargetSpencerFrontendServiceDeleteRepositoryRouter } from './x-amz-target-spencer-frontend-service-delete-repository'
import { XAmzTargetSpencerFrontendServiceDeleteRepositoryPolicyRouter } from './x-amz-target-spencer-frontend-service-delete-repository-policy'
import { XAmzTargetSpencerFrontendServiceDescribeImageTagsRouter } from './x-amz-target-spencer-frontend-service-describe-image-tags'
import { XAmzTargetSpencerFrontendServiceDescribeImagesRouter } from './x-amz-target-spencer-frontend-service-describe-images'
import { XAmzTargetSpencerFrontendServiceDescribeRegistriesRouter } from './x-amz-target-spencer-frontend-service-describe-registries'
import { XAmzTargetSpencerFrontendServiceDescribeRepositoriesRouter } from './x-amz-target-spencer-frontend-service-describe-repositories'
import { XAmzTargetSpencerFrontendServiceGetAuthorizationTokenRouter } from './x-amz-target-spencer-frontend-service-get-authorization-token'
import { XAmzTargetSpencerFrontendServiceGetRegistryCatalogDataRouter } from './x-amz-target-spencer-frontend-service-get-registry-catalog-data'
import { XAmzTargetSpencerFrontendServiceGetRepositoryCatalogDataRouter } from './x-amz-target-spencer-frontend-service-get-repository-catalog-data'
import { XAmzTargetSpencerFrontendServiceGetRepositoryPolicyRouter } from './x-amz-target-spencer-frontend-service-get-repository-policy'
import { XAmzTargetSpencerFrontendServiceInitiateLayerUploadRouter } from './x-amz-target-spencer-frontend-service-initiate-layer-upload'
import { XAmzTargetSpencerFrontendServiceListTagsForResourceRouter } from './x-amz-target-spencer-frontend-service-list-tags-for-resource'
import { XAmzTargetSpencerFrontendServicePutImageRouter } from './x-amz-target-spencer-frontend-service-put-image'
import { XAmzTargetSpencerFrontendServicePutRegistryCatalogDataRouter } from './x-amz-target-spencer-frontend-service-put-registry-catalog-data'
import { XAmzTargetSpencerFrontendServicePutRepositoryCatalogDataRouter } from './x-amz-target-spencer-frontend-service-put-repository-catalog-data'
import { XAmzTargetSpencerFrontendServiceSetRepositoryPolicyRouter } from './x-amz-target-spencer-frontend-service-set-repository-policy'
import { XAmzTargetSpencerFrontendServiceTagResourceRouter } from './x-amz-target-spencer-frontend-service-tag-resource'
import { XAmzTargetSpencerFrontendServiceUntagResourceRouter } from './x-amz-target-spencer-frontend-service-untag-resource'
import { XAmzTargetSpencerFrontendServiceUploadLayerPartRouter } from './x-amz-target-spencer-frontend-service-upload-layer-part'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetSpencerFrontendServiceBatchCheckLayerAvailability:
    XAmzTargetSpencerFrontendServiceBatchCheckLayerAvailabilityRouter,
  XAmzTargetSpencerFrontendServiceBatchDeleteImage:
    XAmzTargetSpencerFrontendServiceBatchDeleteImageRouter,
  XAmzTargetSpencerFrontendServiceCompleteLayerUpload:
    XAmzTargetSpencerFrontendServiceCompleteLayerUploadRouter,
  XAmzTargetSpencerFrontendServiceCreateRepository:
    XAmzTargetSpencerFrontendServiceCreateRepositoryRouter,
  XAmzTargetSpencerFrontendServiceDeleteRepository:
    XAmzTargetSpencerFrontendServiceDeleteRepositoryRouter,
  XAmzTargetSpencerFrontendServiceDeleteRepositoryPolicy:
    XAmzTargetSpencerFrontendServiceDeleteRepositoryPolicyRouter,
  XAmzTargetSpencerFrontendServiceDescribeImageTags:
    XAmzTargetSpencerFrontendServiceDescribeImageTagsRouter,
  XAmzTargetSpencerFrontendServiceDescribeImages:
    XAmzTargetSpencerFrontendServiceDescribeImagesRouter,
  XAmzTargetSpencerFrontendServiceDescribeRegistries:
    XAmzTargetSpencerFrontendServiceDescribeRegistriesRouter,
  XAmzTargetSpencerFrontendServiceDescribeRepositories:
    XAmzTargetSpencerFrontendServiceDescribeRepositoriesRouter,
  XAmzTargetSpencerFrontendServiceGetAuthorizationToken:
    XAmzTargetSpencerFrontendServiceGetAuthorizationTokenRouter,
  XAmzTargetSpencerFrontendServiceGetRegistryCatalogData:
    XAmzTargetSpencerFrontendServiceGetRegistryCatalogDataRouter,
  XAmzTargetSpencerFrontendServiceGetRepositoryCatalogData:
    XAmzTargetSpencerFrontendServiceGetRepositoryCatalogDataRouter,
  XAmzTargetSpencerFrontendServiceGetRepositoryPolicy:
    XAmzTargetSpencerFrontendServiceGetRepositoryPolicyRouter,
  XAmzTargetSpencerFrontendServiceInitiateLayerUpload:
    XAmzTargetSpencerFrontendServiceInitiateLayerUploadRouter,
  XAmzTargetSpencerFrontendServiceListTagsForResource:
    XAmzTargetSpencerFrontendServiceListTagsForResourceRouter,
  XAmzTargetSpencerFrontendServicePutImage: XAmzTargetSpencerFrontendServicePutImageRouter,
  XAmzTargetSpencerFrontendServicePutRegistryCatalogData:
    XAmzTargetSpencerFrontendServicePutRegistryCatalogDataRouter,
  XAmzTargetSpencerFrontendServicePutRepositoryCatalogData:
    XAmzTargetSpencerFrontendServicePutRepositoryCatalogDataRouter,
  XAmzTargetSpencerFrontendServiceSetRepositoryPolicy:
    XAmzTargetSpencerFrontendServiceSetRepositoryPolicyRouter,
  XAmzTargetSpencerFrontendServiceTagResource: XAmzTargetSpencerFrontendServiceTagResourceRouter,
  XAmzTargetSpencerFrontendServiceUntagResource:
    XAmzTargetSpencerFrontendServiceUntagResourceRouter,
  XAmzTargetSpencerFrontendServiceUploadLayerPart:
    XAmzTargetSpencerFrontendServiceUploadLayerPartRouter,
})
