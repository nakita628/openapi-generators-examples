import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  BatchCheckLayerAvailabilityRequestSchema,
  BatchCheckLayerAvailabilityResponseSchema,
  BatchDeleteImageRequestSchema,
  BatchDeleteImageResponseSchema,
  CompleteLayerUploadRequestSchema,
  CompleteLayerUploadResponseSchema,
  CreateRepositoryRequestSchema,
  CreateRepositoryResponseSchema,
  DeleteRepositoryPolicyRequestSchema,
  DeleteRepositoryPolicyResponseSchema,
  DeleteRepositoryRequestSchema,
  DeleteRepositoryResponseSchema,
  DescribeImageTagsResponseSchema,
  DescribeImagesResponseSchema,
  DescribeRegistriesResponseSchema,
  DescribeRepositoriesResponseSchema,
  GetAuthorizationTokenRequestSchema,
  GetAuthorizationTokenResponseSchema,
  GetRegistryCatalogDataRequestSchema,
  GetRegistryCatalogDataResponseSchema,
  GetRepositoryCatalogDataRequestSchema,
  GetRepositoryCatalogDataResponseSchema,
  GetRepositoryPolicyRequestSchema,
  GetRepositoryPolicyResponseSchema,
  ImageIdentifierListSchema,
  InitiateLayerUploadRequestSchema,
  InitiateLayerUploadResponseSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  PutImageRequestSchema,
  PutImageResponseSchema,
  PutRegistryCatalogDataRequestSchema,
  PutRegistryCatalogDataResponseSchema,
  PutRepositoryCatalogDataRequestSchema,
  PutRepositoryCatalogDataResponseSchema,
  RegistryIdSchema,
  RepositoryNameListSchema,
  RepositoryNameSchema,
  SetRepositoryPolicyRequestSchema,
  SetRepositoryPolicyResponseSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
  UploadLayerPartRequestSchema,
  UploadLayerPartResponseSchema,
} from './components'

export const contract = {
  postXAmzTargetSpencerFrontendServiceBatchCheckLayerAvailability: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SpencerFrontendService.BatchCheckLayerAvailability',
      description:
        '<p>Checks the availability of one or more image layers that are within a repository in a public registry. When an image is pushed to a repository, each image layer is checked to verify if it has been uploaded before. If it has been uploaded, then the image layer is skipped.</p> <note> <p>This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the <code>docker</code> CLI to pull, tag, and push images.</p> </note>',
      successDescription: 'Success',
    })
    .input(BatchCheckLayerAvailabilityRequestSchema)
    .output(BatchCheckLayerAvailabilityResponseSchema),
  postXAmzTargetSpencerFrontendServiceBatchDeleteImage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SpencerFrontendService.BatchDeleteImage',
      description:
        "<p>Deletes a list of specified images that are within a repository in a public registry. Images are specified with either an <code>imageTag</code> or <code>imageDigest</code>.</p> <p>You can remove a tag from an image by specifying the image's tag in your request. When you remove the last tag from an image, the image is deleted from your repository.</p> <p>You can completely delete an image (and all of its tags) by specifying the digest of the image in your request.</p>",
      successDescription: 'Success',
    })
    .input(BatchDeleteImageRequestSchema)
    .output(BatchDeleteImageResponseSchema),
  postXAmzTargetSpencerFrontendServiceCompleteLayerUpload: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SpencerFrontendService.CompleteLayerUpload',
      description:
        '<p>Informs Amazon ECR that the image layer upload is complete for a specified public registry, repository name, and upload ID. You can optionally provide a <code>sha256</code> digest of the image layer for data validation purposes.</p> <p>When an image is pushed, the CompleteLayerUpload API is called once for each new image layer to verify that the upload is complete.</p> <note> <p>This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the <code>docker</code> CLI to pull, tag, and push images.</p> </note>',
      successDescription: 'Success',
    })
    .input(CompleteLayerUploadRequestSchema)
    .output(CompleteLayerUploadResponseSchema),
  postXAmzTargetSpencerFrontendServiceCreateRepository: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SpencerFrontendService.CreateRepository',
      description:
        'Creates a repository in a public registry. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/Repositories.html">Amazon ECR repositories</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
      successDescription: 'Success',
    })
    .input(CreateRepositoryRequestSchema)
    .output(CreateRepositoryResponseSchema),
  postXAmzTargetSpencerFrontendServiceDeleteRepository: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SpencerFrontendService.DeleteRepository',
      description:
        'Deletes a repository in a public registry. If the repository contains images, you must either manually delete all images in the repository or use the <code>force</code> option. This option deletes all images on your behalf before deleting the repository.',
      successDescription: 'Success',
    })
    .input(DeleteRepositoryRequestSchema)
    .output(DeleteRepositoryResponseSchema),
  postXAmzTargetSpencerFrontendServiceDeleteRepositoryPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SpencerFrontendService.DeleteRepositoryPolicy',
      description: "Deletes the repository policy that's associated with the specified repository.",
      successDescription: 'Success',
    })
    .input(DeleteRepositoryPolicyRequestSchema)
    .output(DeleteRepositoryPolicyResponseSchema),
  postXAmzTargetSpencerFrontendServiceDescribeImageTags: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SpencerFrontendService.DescribeImageTags',
      description: 'Returns the image tag details for a repository in a public registry.',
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
                  "The Amazon Web Services account ID that's associated with the public registry that contains the repository where images are described. If you do not specify a registry, the default public registry is assumed.",
              }),
          )
          .exactOptional(),
        repositoryName: z.intersection(
          RepositoryNameSchema,
          z
            .any()
            .meta({
              description:
                'The name of the repository that contains the image tag details to describe.',
            }),
        ),
      }),
    )
    .output(DescribeImageTagsResponseSchema),
  postXAmzTargetSpencerFrontendServiceDescribeImages: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SpencerFrontendService.DescribeImages',
      description:
        "<p>Returns metadata that's related to the images in a repository in a public registry.</p> <note> <p>Beginning with Docker version 1.9, the Docker client compresses image layers before pushing them to a V2 Docker registry. The output of the <code>docker images</code> command shows the uncompressed image size. Therefore, it might return a larger image size than the image sizes that are returned by <a>DescribeImages</a>.</p> </note>",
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
                  "The Amazon Web Services account ID that's associated with the public registry that contains the repository where images are described. If you do not specify a registry, the default public registry is assumed.",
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
      }),
    )
    .output(DescribeImagesResponseSchema),
  postXAmzTargetSpencerFrontendServiceDescribeRegistries: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SpencerFrontendService.DescribeRegistries',
      description: 'Returns details for a public registry.',
      successDescription: 'Success',
    })
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(DescribeRegistriesResponseSchema),
  postXAmzTargetSpencerFrontendServiceDescribeRepositories: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SpencerFrontendService.DescribeRepositories',
      description: 'Describes repositories that are in a public registry.',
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
                  "The Amazon Web Services account ID that's associated with the registry that contains the repositories to be described. If you do not specify a registry, the default public registry is assumed.",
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
  postXAmzTargetSpencerFrontendServiceGetAuthorizationToken: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SpencerFrontendService.GetAuthorizationToken',
      description:
        'Retrieves an authorization token. An authorization token represents your IAM authentication credentials. You can use it to access any Amazon ECR registry that your IAM principal has access to. The authorization token is valid for 12 hours. This API requires the <code>ecr-public:GetAuthorizationToken</code> and <code>sts:GetServiceBearerToken</code> permissions.',
      successDescription: 'Success',
    })
    .input(GetAuthorizationTokenRequestSchema)
    .output(GetAuthorizationTokenResponseSchema),
  postXAmzTargetSpencerFrontendServiceGetRegistryCatalogData: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SpencerFrontendService.GetRegistryCatalogData',
      description: 'Retrieves catalog metadata for a public registry.',
      successDescription: 'Success',
    })
    .input(GetRegistryCatalogDataRequestSchema)
    .output(GetRegistryCatalogDataResponseSchema),
  postXAmzTargetSpencerFrontendServiceGetRepositoryCatalogData: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SpencerFrontendService.GetRepositoryCatalogData',
      description:
        'Retrieve catalog metadata for a repository in a public registry. This metadata is displayed publicly in the Amazon ECR Public Gallery.',
      successDescription: 'Success',
    })
    .input(GetRepositoryCatalogDataRequestSchema)
    .output(GetRepositoryCatalogDataResponseSchema),
  postXAmzTargetSpencerFrontendServiceGetRepositoryPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SpencerFrontendService.GetRepositoryPolicy',
      description: 'Retrieves the repository policy for the specified repository.',
      successDescription: 'Success',
    })
    .input(GetRepositoryPolicyRequestSchema)
    .output(GetRepositoryPolicyResponseSchema),
  postXAmzTargetSpencerFrontendServiceInitiateLayerUpload: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SpencerFrontendService.InitiateLayerUpload',
      description:
        "<p>Notifies Amazon ECR that you intend to upload an image layer.</p> <p>When an image is pushed, the InitiateLayerUpload API is called once for each image layer that hasn't already been uploaded. Whether an image layer uploads is determined by the BatchCheckLayerAvailability API action.</p> <note> <p>This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the <code>docker</code> CLI to pull, tag, and push images.</p> </note>",
      successDescription: 'Success',
    })
    .input(InitiateLayerUploadRequestSchema)
    .output(InitiateLayerUploadResponseSchema),
  postXAmzTargetSpencerFrontendServiceListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SpencerFrontendService.ListTagsForResource',
      description: 'List the tags for an Amazon ECR Public resource.',
      successDescription: 'Success',
    })
    .input(ListTagsForResourceRequestSchema)
    .output(ListTagsForResourceResponseSchema),
  postXAmzTargetSpencerFrontendServicePutImage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SpencerFrontendService.PutImage',
      description:
        '<p>Creates or updates the image manifest and tags that are associated with an image.</p> <p>When an image is pushed and all new image layers have been uploaded, the PutImage API is called once to create or update the image manifest and the tags that are associated with the image.</p> <note> <p>This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the <code>docker</code> CLI to pull, tag, and push images.</p> </note>',
      successDescription: 'Success',
    })
    .input(PutImageRequestSchema)
    .output(PutImageResponseSchema),
  postXAmzTargetSpencerFrontendServicePutRegistryCatalogData: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SpencerFrontendService.PutRegistryCatalogData',
      description: 'Create or update the catalog data for a public registry.',
      successDescription: 'Success',
    })
    .input(PutRegistryCatalogDataRequestSchema)
    .output(PutRegistryCatalogDataResponseSchema),
  postXAmzTargetSpencerFrontendServicePutRepositoryCatalogData: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SpencerFrontendService.PutRepositoryCatalogData',
      description: 'Creates or updates the catalog data for a repository in a public registry.',
      successDescription: 'Success',
    })
    .input(PutRepositoryCatalogDataRequestSchema)
    .output(PutRepositoryCatalogDataResponseSchema),
  postXAmzTargetSpencerFrontendServiceSetRepositoryPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SpencerFrontendService.SetRepositoryPolicy',
      description:
        'Applies a repository policy to the specified public repository to control access permissions. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/repository-policies.html">Amazon ECR Repository Policies</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
      successDescription: 'Success',
    })
    .input(SetRepositoryPolicyRequestSchema)
    .output(SetRepositoryPolicyResponseSchema),
  postXAmzTargetSpencerFrontendServiceTagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SpencerFrontendService.TagResource',
      description:
        "Associates the specified tags to a resource with the specified <code>resourceArn</code>. If existing tags on a resource aren't specified in the request parameters, they aren't changed. When a resource is deleted, the tags associated with that resource are also deleted.",
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema)
    .output(TagResourceResponseSchema),
  postXAmzTargetSpencerFrontendServiceUntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SpencerFrontendService.UntagResource',
      description: 'Deletes specified tags from a resource.',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResponseSchema),
  postXAmzTargetSpencerFrontendServiceUploadLayerPart: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SpencerFrontendService.UploadLayerPart',
      description:
        '<p>Uploads an image layer part to Amazon ECR.</p> <p>When an image is pushed, each new image layer is uploaded in parts. The maximum size of each image layer part can be 20971520 bytes (about 20MB). The UploadLayerPart API is called once for each new image layer part.</p> <note> <p>This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the <code>docker</code> CLI to pull, tag, and push images.</p> </note>',
      successDescription: 'Success',
    })
    .input(UploadLayerPartRequestSchema)
    .output(UploadLayerPartResponseSchema),
}
