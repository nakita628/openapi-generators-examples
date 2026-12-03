import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  BatchCheckLayerAvailabilityRequestSchema,
  BatchCheckLayerAvailabilityResponseSchema,
  BatchDeleteImageRequestSchema,
  BatchDeleteImageResponseSchema,
  BatchGetImageRequestSchema,
  BatchGetImageResponseSchema,
  BatchGetRepositoryScanningConfigurationRequestSchema,
  BatchGetRepositoryScanningConfigurationResponseSchema,
  CompleteLayerUploadRequestSchema,
  CompleteLayerUploadResponseSchema,
  CreatePullThroughCacheRuleRequestSchema,
  CreatePullThroughCacheRuleResponseSchema,
  CreateRepositoryRequestSchema,
  CreateRepositoryResponseSchema,
  DeleteLifecyclePolicyRequestSchema,
  DeleteLifecyclePolicyResponseSchema,
  DeletePullThroughCacheRuleRequestSchema,
  DeletePullThroughCacheRuleResponseSchema,
  DeleteRegistryPolicyRequestSchema,
  DeleteRegistryPolicyResponseSchema,
  DeleteRepositoryPolicyRequestSchema,
  DeleteRepositoryPolicyResponseSchema,
  DeleteRepositoryRequestSchema,
  DeleteRepositoryResponseSchema,
  DescribeImageReplicationStatusRequestSchema,
  DescribeImageReplicationStatusResponseSchema,
  DescribeImageScanFindingsResponseSchema,
  DescribeImagesFilterSchema,
  DescribeImagesResponseSchema,
  DescribePullThroughCacheRulesResponseSchema,
  DescribeRegistryRequestSchema,
  DescribeRegistryResponseSchema,
  DescribeRepositoriesResponseSchema,
  GetAuthorizationTokenRequestSchema,
  GetAuthorizationTokenResponseSchema,
  GetDownloadUrlForLayerRequestSchema,
  GetDownloadUrlForLayerResponseSchema,
  GetLifecyclePolicyPreviewResponseSchema,
  GetLifecyclePolicyRequestSchema,
  GetLifecyclePolicyResponseSchema,
  GetRegistryPolicyRequestSchema,
  GetRegistryPolicyResponseSchema,
  GetRegistryScanningConfigurationRequestSchema,
  GetRegistryScanningConfigurationResponseSchema,
  GetRepositoryPolicyRequestSchema,
  GetRepositoryPolicyResponseSchema,
  ImageIdentifierListSchema,
  ImageIdentifierSchema,
  InitiateLayerUploadRequestSchema,
  InitiateLayerUploadResponseSchema,
  LifecyclePolicyPreviewFilterSchema,
  ListImagesFilterSchema,
  ListImagesResponseSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  PullThroughCacheRuleRepositoryPrefixListSchema,
  PutImageRequestSchema,
  PutImageResponseSchema,
  PutImageScanningConfigurationRequestSchema,
  PutImageScanningConfigurationResponseSchema,
  PutImageTagMutabilityRequestSchema,
  PutImageTagMutabilityResponseSchema,
  PutLifecyclePolicyRequestSchema,
  PutLifecyclePolicyResponseSchema,
  PutRegistryPolicyRequestSchema,
  PutRegistryPolicyResponseSchema,
  PutRegistryScanningConfigurationRequestSchema,
  PutRegistryScanningConfigurationResponseSchema,
  PutReplicationConfigurationRequestSchema,
  PutReplicationConfigurationResponseSchema,
  RegistryIdSchema,
  RepositoryNameListSchema,
  RepositoryNameSchema,
  SetRepositoryPolicyRequestSchema,
  SetRepositoryPolicyResponseSchema,
  StartImageScanRequestSchema,
  StartImageScanResponseSchema,
  StartLifecyclePolicyPreviewRequestSchema,
  StartLifecyclePolicyPreviewResponseSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
  UploadLayerPartRequestSchema,
  UploadLayerPartResponseSchema,
} from './components'

export const contract = {
  postXAmzTargetAmazonEC2ContainerRegistryV20150921BatchCheckLayerAvailability: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchCheckLayerAvailability',
      description:
        '<p>Checks the availability of one or more image layers in a repository.</p> <p>When an image is pushed to a repository, each image layer is checked to verify if it has been uploaded before. If it has been uploaded, then the image layer is skipped.</p> <note> <p>This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the <code>docker</code> CLI to pull, tag, and push images.</p> </note>',
      successDescription: 'Success',
    })
    .input(BatchCheckLayerAvailabilityRequestSchema)
    .output(BatchCheckLayerAvailabilityResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921BatchDeleteImage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchDeleteImage',
      description:
        "<p>Deletes a list of specified images within a repository. Images are specified with either an <code>imageTag</code> or <code>imageDigest</code>.</p> <p>You can remove a tag from an image by specifying the image's tag in your request. When you remove the last tag from an image, the image is deleted from your repository.</p> <p>You can completely delete an image (and all of its tags) by specifying the image's digest in your request.</p>",
      successDescription: 'Success',
    })
    .input(BatchDeleteImageRequestSchema)
    .output(BatchDeleteImageResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921BatchGetImage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchGetImage',
      description:
        '<p>Gets detailed information for an image. Images are specified with either an <code>imageTag</code> or <code>imageDigest</code>.</p> <p>When an image is pulled, the BatchGetImage API is called once to retrieve the image manifest.</p>',
      successDescription: 'Success',
    })
    .input(BatchGetImageRequestSchema)
    .output(BatchGetImageResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921BatchGetRepositoryScanningConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchGetRepositoryScanningConfiguration',
      description: 'Gets the scanning configuration for one or more repositories.',
      successDescription: 'Success',
    })
    .input(BatchGetRepositoryScanningConfigurationRequestSchema)
    .output(BatchGetRepositoryScanningConfigurationResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921CompleteLayerUpload: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CompleteLayerUpload',
      description:
        '<p>Informs Amazon ECR that the image layer upload has completed for a specified registry, repository name, and upload ID. You can optionally provide a <code>sha256</code> digest of the image layer for data validation purposes.</p> <p>When an image is pushed, the CompleteLayerUpload API is called once per each new image layer to verify that the upload has completed.</p> <note> <p>This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the <code>docker</code> CLI to pull, tag, and push images.</p> </note>',
      successDescription: 'Success',
    })
    .input(CompleteLayerUploadRequestSchema)
    .output(CompleteLayerUploadResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921CreatePullThroughCacheRule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CreatePullThroughCacheRule',
      description:
        'Creates a pull through cache rule. A pull through cache rule provides a way to cache images from an external public registry in your Amazon ECR private registry.',
      successDescription: 'Success',
    })
    .input(CreatePullThroughCacheRuleRequestSchema)
    .output(CreatePullThroughCacheRuleResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921CreateRepository: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CreateRepository',
      description:
        'Creates a repository. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/Repositories.html">Amazon ECR repositories</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
      successDescription: 'Success',
    })
    .input(CreateRepositoryRequestSchema)
    .output(CreateRepositoryResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteLifecyclePolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteLifecyclePolicy',
      description: 'Deletes the lifecycle policy associated with the specified repository.',
      successDescription: 'Success',
    })
    .input(DeleteLifecyclePolicyRequestSchema)
    .output(DeleteLifecyclePolicyResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921DeletePullThroughCacheRule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeletePullThroughCacheRule',
      description: 'Deletes a pull through cache rule.',
      successDescription: 'Success',
    })
    .input(DeletePullThroughCacheRuleRequestSchema)
    .output(DeletePullThroughCacheRuleResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRegistryPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRegistryPolicy',
      description: 'Deletes the registry permissions policy.',
      successDescription: 'Success',
    })
    .input(DeleteRegistryPolicyRequestSchema)
    .output(DeleteRegistryPolicyResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRepository: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRepository',
      description:
        'Deletes a repository. If the repository contains images, you must either delete all images in the repository or use the <code>force</code> option to delete the repository.',
      successDescription: 'Success',
    })
    .input(DeleteRepositoryRequestSchema)
    .output(DeleteRepositoryResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRepositoryPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRepositoryPolicy',
      description: 'Deletes the repository policy associated with the specified repository.',
      successDescription: 'Success',
    })
    .input(DeleteRepositoryPolicyRequestSchema)
    .output(DeleteRepositoryPolicyResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImageReplicationStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImageReplicationStatus',
      description: 'Returns the replication status for a specified image.',
      successDescription: 'Success',
    })
    .input(DescribeImageReplicationStatusRequestSchema)
    .output(DescribeImageReplicationStatusResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImageScanFindings: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImageScanFindings',
      description: 'Returns the scan findings for the specified image.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        registryId: z
          .intersection(
            RegistryIdSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Web Services account ID associated with the registry that contains the repository in which to describe the image scan findings for. If you do not specify a registry, the default registry is assumed.',
              }),
          )
          .exactOptional(),
        repositoryName: z.intersection(
          RepositoryNameSchema,
          z
            .any()
            .meta({
              description: 'The repository for the image for which to describe the scan findings.',
            }),
        ),
        imageId: ImageIdentifierSchema,
      }),
    )
    .output(DescribeImageScanFindingsResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImages: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImages',
      description:
        '<p>Returns metadata about the images in a repository.</p> <note> <p>Beginning with Docker version 1.9, the Docker client compresses image layers before pushing them to a V2 Docker registry. The output of the <code>docker images</code> command shows the uncompressed image size, so it may return a larger image size than the image sizes returned by <a>DescribeImages</a>.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        registryId: z
          .intersection(
            RegistryIdSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Web Services account ID associated with the registry that contains the repository in which to describe images. If you do not specify a registry, the default registry is assumed.',
              }),
          )
          .exactOptional(),
        repositoryName: z.intersection(
          RepositoryNameSchema,
          z.any().meta({ description: 'The repository that contains the images to describe.' }),
        ),
        imageIds: z
          .intersection(
            ImageIdentifierListSchema,
            z.any().meta({ description: 'The list of image IDs for the requested repository.' }),
          )
          .exactOptional(),
        filter: z
          .intersection(
            DescribeImagesFilterSchema,
            z
              .any()
              .meta({
                description:
                  'The filter key and value with which to filter your <code>DescribeImages</code> results.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeImagesResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribePullThroughCacheRules: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribePullThroughCacheRules',
      description: 'Returns the pull through cache rules for a registry.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        registryId: z
          .intersection(
            RegistryIdSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Web Services account ID associated with the registry to return the pull through cache rules for. If you do not specify a registry, the default registry is assumed.',
              }),
          )
          .exactOptional(),
        ecrRepositoryPrefixes: z
          .intersection(
            PullThroughCacheRuleRepositoryPrefixListSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon ECR repository prefixes associated with the pull through cache rules to return. If no repository prefix value is specified, all pull through cache rules are returned.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribePullThroughCacheRulesResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeRegistry: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeRegistry',
      description:
        'Describes the settings for a registry. The replication configuration for a repository can be created or updated with the <a>PutReplicationConfiguration</a> API action.',
      successDescription: 'Success',
    })
    .input(DescribeRegistryRequestSchema)
    .output(DescribeRegistryResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeRepositories: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeRepositories',
      description: 'Describes image repositories in a registry.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        registryId: z
          .intersection(
            RegistryIdSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Web Services account ID associated with the registry that contains the repositories to be described. If you do not specify a registry, the default registry is assumed.',
              }),
          )
          .exactOptional(),
        repositoryNames: z
          .intersection(
            RepositoryNameListSchema,
            z
              .any()
              .meta({
                description:
                  'A list of repositories to describe. If this parameter is omitted, then all repositories in a registry are described.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeRepositoriesResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921GetAuthorizationToken: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetAuthorizationToken',
      description:
        '<p>Retrieves an authorization token. An authorization token represents your IAM authentication credentials and can be used to access any Amazon ECR registry that your IAM principal has access to. The authorization token is valid for 12 hours.</p> <p>The <code>authorizationToken</code> returned is a base64 encoded string that can be decoded and used in a <code>docker login</code> command to authenticate to a registry. The CLI offers an <code>get-login-password</code> command that simplifies the login process. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/Registries.html#registry_auth">Registry authentication</a> in the <i>Amazon Elastic Container Registry User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(GetAuthorizationTokenRequestSchema)
    .output(GetAuthorizationTokenResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921GetDownloadUrlForLayer: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetDownloadUrlForLayer',
      description:
        '<p>Retrieves the pre-signed Amazon S3 download URL corresponding to an image layer. You can only get URLs for image layers that are referenced in an image.</p> <p>When an image is pulled, the GetDownloadUrlForLayer API is called once per image layer that is not already cached.</p> <note> <p>This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the <code>docker</code> CLI to pull, tag, and push images.</p> </note>',
      successDescription: 'Success',
    })
    .input(GetDownloadUrlForLayerRequestSchema)
    .output(GetDownloadUrlForLayerResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921GetLifecyclePolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicy',
      description: 'Retrieves the lifecycle policy for the specified repository.',
      successDescription: 'Success',
    })
    .input(GetLifecyclePolicyRequestSchema)
    .output(GetLifecyclePolicyResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921GetLifecyclePolicyPreview: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicyPreview',
      description:
        'Retrieves the results of the lifecycle policy preview request for the specified repository.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        registryId: z
          .intersection(
            RegistryIdSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Web Services account ID associated with the registry that contains the repository. If you do not specify a registry, the default registry is assumed.',
              }),
          )
          .exactOptional(),
        repositoryName: z.intersection(
          RepositoryNameSchema,
          z.any().meta({ description: 'The name of the repository.' }),
        ),
        imageIds: z
          .intersection(
            ImageIdentifierListSchema,
            z.any().meta({ description: 'The list of imageIDs to be included.' }),
          )
          .exactOptional(),
        filter: z
          .intersection(
            LifecyclePolicyPreviewFilterSchema,
            z
              .any()
              .meta({
                description:
                  'An optional parameter that filters results based on image tag status and all tags, if tagged.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetLifecyclePolicyPreviewResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921GetRegistryPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRegistryPolicy',
      description: 'Retrieves the permissions policy for a registry.',
      successDescription: 'Success',
    })
    .input(GetRegistryPolicyRequestSchema)
    .output(GetRegistryPolicyResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921GetRegistryScanningConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRegistryScanningConfiguration',
      description: 'Retrieves the scanning configuration for a registry.',
      successDescription: 'Success',
    })
    .input(GetRegistryScanningConfigurationRequestSchema)
    .output(GetRegistryScanningConfigurationResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921GetRepositoryPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRepositoryPolicy',
      description: 'Retrieves the repository policy for the specified repository.',
      successDescription: 'Success',
    })
    .input(GetRepositoryPolicyRequestSchema)
    .output(GetRepositoryPolicyResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921InitiateLayerUpload: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.InitiateLayerUpload',
      description:
        '<p>Notifies Amazon ECR that you intend to upload an image layer.</p> <p>When an image is pushed, the InitiateLayerUpload API is called once per image layer that has not already been uploaded. Whether or not an image layer has been uploaded is determined by the BatchCheckLayerAvailability API action.</p> <note> <p>This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the <code>docker</code> CLI to pull, tag, and push images.</p> </note>',
      successDescription: 'Success',
    })
    .input(InitiateLayerUploadRequestSchema)
    .output(InitiateLayerUploadResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921ListImages: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.ListImages',
      description:
        '<p>Lists all the image IDs for the specified repository.</p> <p>You can filter images based on whether or not they are tagged by using the <code>tagStatus</code> filter and specifying either <code>TAGGED</code>, <code>UNTAGGED</code> or <code>ANY</code>. For example, you can filter your results to return only <code>UNTAGGED</code> images and then pipe that result to a <a>BatchDeleteImage</a> operation to delete them. Or, you can filter your results to return only <code>TAGGED</code> images to list all of the tags in your repository.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        registryId: z
          .intersection(
            RegistryIdSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Web Services account ID associated with the registry that contains the repository in which to list images. If you do not specify a registry, the default registry is assumed.',
              }),
          )
          .exactOptional(),
        repositoryName: z.intersection(
          RepositoryNameSchema,
          z.any().meta({ description: 'The repository with image IDs to be listed.' }),
        ),
        filter: z
          .intersection(
            ListImagesFilterSchema,
            z
              .any()
              .meta({
                description:
                  'The filter key and value with which to filter your <code>ListImages</code> results.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListImagesResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921ListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.ListTagsForResource',
      description: 'List the tags for an Amazon ECR resource.',
      successDescription: 'Success',
    })
    .input(ListTagsForResourceRequestSchema)
    .output(ListTagsForResourceResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921PutImage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImage',
      description:
        '<p>Creates or updates the image manifest and tags associated with an image.</p> <p>When an image is pushed and all new image layers have been uploaded, the PutImage API is called once to create or update the image manifest and the tags associated with the image.</p> <note> <p>This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the <code>docker</code> CLI to pull, tag, and push images.</p> </note>',
      successDescription: 'Success',
    })
    .input(PutImageRequestSchema)
    .output(PutImageResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921PutImageScanningConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImageScanningConfiguration',
      description:
        '<important> <p>The <code>PutImageScanningConfiguration</code> API is being deprecated, in favor of specifying the image scanning configuration at the registry level. For more information, see <a>PutRegistryScanningConfiguration</a>.</p> </important> <p>Updates the image scanning configuration for the specified repository.</p>',
      successDescription: 'Success',
    })
    .input(PutImageScanningConfigurationRequestSchema)
    .output(PutImageScanningConfigurationResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921PutImageTagMutability: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImageTagMutability',
      description:
        'Updates the image tag mutability settings for the specified repository. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-tag-mutability.html">Image tag mutability</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
      successDescription: 'Success',
    })
    .input(PutImageTagMutabilityRequestSchema)
    .output(PutImageTagMutabilityResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921PutLifecyclePolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutLifecyclePolicy',
      description:
        'Creates or updates the lifecycle policy for the specified repository. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/LifecyclePolicies.html">Lifecycle policy template</a>.',
      successDescription: 'Success',
    })
    .input(PutLifecyclePolicyRequestSchema)
    .output(PutLifecyclePolicyResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921PutRegistryPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutRegistryPolicy',
      description:
        '<p>Creates or updates the permissions policy for your registry.</p> <p>A registry policy is used to specify permissions for another Amazon Web Services account and is used when configuring cross-account replication. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/registry-permissions.html">Registry permissions</a> in the <i>Amazon Elastic Container Registry User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(PutRegistryPolicyRequestSchema)
    .output(PutRegistryPolicyResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921PutRegistryScanningConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutRegistryScanningConfiguration',
      description: 'Creates or updates the scanning configuration for your private registry.',
      successDescription: 'Success',
    })
    .input(PutRegistryScanningConfigurationRequestSchema)
    .output(PutRegistryScanningConfigurationResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921PutReplicationConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutReplicationConfiguration',
      description:
        '<p>Creates or updates the replication configuration for a registry. The existing replication configuration for a repository can be retrieved with the <a>DescribeRegistry</a> API action. The first time the PutReplicationConfiguration API is called, a service-linked IAM role is created in your account for the replication process. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/using-service-linked-roles.html">Using service-linked roles for Amazon ECR</a> in the <i>Amazon Elastic Container Registry User Guide</i>.</p> <note> <p>When configuring cross-account replication, the destination account must grant the source account permission to replicate. This permission is controlled using a registry permissions policy. For more information, see <a>PutRegistryPolicy</a>.</p> </note>',
      successDescription: 'Success',
    })
    .input(PutReplicationConfigurationRequestSchema)
    .output(PutReplicationConfigurationResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921SetRepositoryPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.SetRepositoryPolicy',
      description:
        'Applies a repository policy to the specified repository to control access permissions. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/repository-policies.html">Amazon ECR Repository policies</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
      successDescription: 'Success',
    })
    .input(SetRepositoryPolicyRequestSchema)
    .output(SetRepositoryPolicyResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921StartImageScan: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.StartImageScan',
      description:
        'Starts an image vulnerability scan. An image scan can only be started once per 24 hours on an individual image. This limit includes if an image was scanned on initial push. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-scanning.html">Image scanning</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
      successDescription: 'Success',
    })
    .input(StartImageScanRequestSchema)
    .output(StartImageScanResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921StartLifecyclePolicyPreview: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.StartLifecyclePolicyPreview',
      description:
        'Starts a preview of a lifecycle policy for the specified repository. This allows you to see the results before associating the lifecycle policy with the repository.',
      successDescription: 'Success',
    })
    .input(StartLifecyclePolicyPreviewRequestSchema)
    .output(StartLifecyclePolicyPreviewResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921TagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.TagResource',
      description:
        'Adds specified tags to a resource with the specified ARN. Existing tags on a resource are not changed if they are not specified in the request parameters.',
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema)
    .output(TagResourceResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921UntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.UntagResource',
      description: 'Deletes specified tags from a resource.',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResponseSchema),
  postXAmzTargetAmazonEC2ContainerRegistryV20150921UploadLayerPart: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.UploadLayerPart',
      description:
        '<p>Uploads an image layer part to Amazon ECR.</p> <p>When an image is pushed, each new image layer is uploaded in parts. The maximum size of each image layer part can be 20971520 bytes (or about 20MB). The UploadLayerPart API is called once per each new image layer part.</p> <note> <p>This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the <code>docker</code> CLI to pull, tag, and push images.</p> </note>',
      successDescription: 'Success',
    })
    .input(UploadLayerPartRequestSchema)
    .output(UploadLayerPartResponseSchema),
}
