import { initTRPC } from '@trpc/server'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921BatchCheckLayerAvailabilityRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-batch-check-layer-availability'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921BatchDeleteImageRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-batch-delete-image'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921BatchGetImageRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-batch-get-image'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921BatchGetRepositoryScanningConfigurationRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-batch-get-repository-scanning-configuration'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921CompleteLayerUploadRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-complete-layer-upload'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921CreatePullThroughCacheRuleRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-create-pull-through-cache-rule'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921CreateRepositoryRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-create-repository'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921DeleteLifecyclePolicyRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-delete-lifecycle-policy'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921DeletePullThroughCacheRuleRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-delete-pull-through-cache-rule'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRegistryPolicyRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-delete-registry-policy'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRepositoryRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-delete-repository'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRepositoryPolicyRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-delete-repository-policy'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImageReplicationStatusRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-describe-image-replication-status'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImageScanFindingsRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-describe-image-scan-findings'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImagesRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-describe-images'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921DescribePullThroughCacheRulesRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-describe-pull-through-cache-rules'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921DescribeRegistryRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-describe-registry'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921DescribeRepositoriesRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-describe-repositories'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921GetAuthorizationTokenRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-get-authorization-token'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921GetDownloadUrlForLayerRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-get-download-url-for-layer'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921GetLifecyclePolicyRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-get-lifecycle-policy'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921GetLifecyclePolicyPreviewRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-get-lifecycle-policy-preview'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921GetRegistryPolicyRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-get-registry-policy'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921GetRegistryScanningConfigurationRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-get-registry-scanning-configuration'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921GetRepositoryPolicyRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-get-repository-policy'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921InitiateLayerUploadRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-initiate-layer-upload'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921ListImagesRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-list-images'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921ListTagsForResourceRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-list-tags-for-resource'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921PutImageRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-put-image'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921PutImageScanningConfigurationRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-put-image-scanning-configuration'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921PutImageTagMutabilityRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-put-image-tag-mutability'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921PutLifecyclePolicyRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-put-lifecycle-policy'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921PutRegistryPolicyRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-put-registry-policy'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921PutRegistryScanningConfigurationRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-put-registry-scanning-configuration'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921PutReplicationConfigurationRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-put-replication-configuration'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921SetRepositoryPolicyRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-set-repository-policy'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921StartImageScanRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-start-image-scan'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921StartLifecyclePolicyPreviewRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-start-lifecycle-policy-preview'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921TagResourceRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-tag-resource'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921UntagResourceRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-untag-resource'
import { XAmzTargetAmazonEC2ContainerRegistryV20150921UploadLayerPartRouter } from './x-amz-target-amazon-ec2-container-registry-v20150921-upload-layer-part'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAmazonEC2ContainerRegistryV20150921BatchCheckLayerAvailability:
    XAmzTargetAmazonEC2ContainerRegistryV20150921BatchCheckLayerAvailabilityRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921BatchDeleteImage:
    XAmzTargetAmazonEC2ContainerRegistryV20150921BatchDeleteImageRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921BatchGetImage:
    XAmzTargetAmazonEC2ContainerRegistryV20150921BatchGetImageRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921BatchGetRepositoryScanningConfiguration:
    XAmzTargetAmazonEC2ContainerRegistryV20150921BatchGetRepositoryScanningConfigurationRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921CompleteLayerUpload:
    XAmzTargetAmazonEC2ContainerRegistryV20150921CompleteLayerUploadRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921CreatePullThroughCacheRule:
    XAmzTargetAmazonEC2ContainerRegistryV20150921CreatePullThroughCacheRuleRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921CreateRepository:
    XAmzTargetAmazonEC2ContainerRegistryV20150921CreateRepositoryRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921DeleteLifecyclePolicy:
    XAmzTargetAmazonEC2ContainerRegistryV20150921DeleteLifecyclePolicyRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921DeletePullThroughCacheRule:
    XAmzTargetAmazonEC2ContainerRegistryV20150921DeletePullThroughCacheRuleRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRegistryPolicy:
    XAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRegistryPolicyRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRepository:
    XAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRepositoryRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRepositoryPolicy:
    XAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRepositoryPolicyRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImageReplicationStatus:
    XAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImageReplicationStatusRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImageScanFindings:
    XAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImageScanFindingsRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImages:
    XAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImagesRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921DescribePullThroughCacheRules:
    XAmzTargetAmazonEC2ContainerRegistryV20150921DescribePullThroughCacheRulesRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921DescribeRegistry:
    XAmzTargetAmazonEC2ContainerRegistryV20150921DescribeRegistryRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921DescribeRepositories:
    XAmzTargetAmazonEC2ContainerRegistryV20150921DescribeRepositoriesRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921GetAuthorizationToken:
    XAmzTargetAmazonEC2ContainerRegistryV20150921GetAuthorizationTokenRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921GetDownloadUrlForLayer:
    XAmzTargetAmazonEC2ContainerRegistryV20150921GetDownloadUrlForLayerRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921GetLifecyclePolicy:
    XAmzTargetAmazonEC2ContainerRegistryV20150921GetLifecyclePolicyRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921GetLifecyclePolicyPreview:
    XAmzTargetAmazonEC2ContainerRegistryV20150921GetLifecyclePolicyPreviewRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921GetRegistryPolicy:
    XAmzTargetAmazonEC2ContainerRegistryV20150921GetRegistryPolicyRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921GetRegistryScanningConfiguration:
    XAmzTargetAmazonEC2ContainerRegistryV20150921GetRegistryScanningConfigurationRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921GetRepositoryPolicy:
    XAmzTargetAmazonEC2ContainerRegistryV20150921GetRepositoryPolicyRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921InitiateLayerUpload:
    XAmzTargetAmazonEC2ContainerRegistryV20150921InitiateLayerUploadRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921ListImages:
    XAmzTargetAmazonEC2ContainerRegistryV20150921ListImagesRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921ListTagsForResource:
    XAmzTargetAmazonEC2ContainerRegistryV20150921ListTagsForResourceRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921PutImage:
    XAmzTargetAmazonEC2ContainerRegistryV20150921PutImageRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921PutImageScanningConfiguration:
    XAmzTargetAmazonEC2ContainerRegistryV20150921PutImageScanningConfigurationRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921PutImageTagMutability:
    XAmzTargetAmazonEC2ContainerRegistryV20150921PutImageTagMutabilityRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921PutLifecyclePolicy:
    XAmzTargetAmazonEC2ContainerRegistryV20150921PutLifecyclePolicyRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921PutRegistryPolicy:
    XAmzTargetAmazonEC2ContainerRegistryV20150921PutRegistryPolicyRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921PutRegistryScanningConfiguration:
    XAmzTargetAmazonEC2ContainerRegistryV20150921PutRegistryScanningConfigurationRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921PutReplicationConfiguration:
    XAmzTargetAmazonEC2ContainerRegistryV20150921PutReplicationConfigurationRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921SetRepositoryPolicy:
    XAmzTargetAmazonEC2ContainerRegistryV20150921SetRepositoryPolicyRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921StartImageScan:
    XAmzTargetAmazonEC2ContainerRegistryV20150921StartImageScanRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921StartLifecyclePolicyPreview:
    XAmzTargetAmazonEC2ContainerRegistryV20150921StartLifecyclePolicyPreviewRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921TagResource:
    XAmzTargetAmazonEC2ContainerRegistryV20150921TagResourceRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921UntagResource:
    XAmzTargetAmazonEC2ContainerRegistryV20150921UntagResourceRouter,
  XAmzTargetAmazonEC2ContainerRegistryV20150921UploadLayerPart:
    XAmzTargetAmazonEC2ContainerRegistryV20150921UploadLayerPartRouter,
})
