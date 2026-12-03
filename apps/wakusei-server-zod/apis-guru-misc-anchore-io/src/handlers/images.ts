import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AnchoreImageListSchema,
  ContentFilesResponseSchema,
  ContentJAVAPackageResponseSchema,
  ContentMalwareResponseSchema,
  ContentPackageResponseSchema,
  DeleteImageResponseListSchema,
  DeleteImageResponseSchema,
  FileContentSearchListSchema,
  ImageSourceSchema,
  MetadataResponseSchema,
  PolicyEvaluationListSchema,
  RetrievedFileListSchema,
  SecretSearchListSchema,
  VulnerabilityResponseSchema,
} from '../components'

export const getImages = os
  .route({
    method: 'GET',
    path: '/images',
    tags: ['Images'],
    summary: 'List all visible images',
    description: 'List all images visible to the user',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      history: z.stringbool().exactOptional(),
      fulltag: z.string().exactOptional(),
      image_status: z.enum(['all', 'active', 'deleting']).default('active').exactOptional(),
      analysis_status: z
        .enum(['not_analyzed', 'analyzed', 'analyzing', 'analysis_failed'])
        .exactOptional(),
    }),
  )
  .output(AnchoreImageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postImages = os
  .route({
    method: 'POST',
    path: '/images',
    tags: ['Images'],
    summary: 'Submit a new image for analysis by the engine',
    description: 'Creates a new analysis task that is executed asynchronously',
    successDescription: 'Successfully added image to analysis queue',
  })
  .input(
    z.object({
      force: z.stringbool().exactOptional(),
      autosubscribe: z.stringbool().exactOptional(),
      annotations: z
        .object({})
        .meta({
          description: 'Annotations to be associated with the added image in key/value form',
        })
        .exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            "Optional override of the image creation time, only honored when both tag and digest are also supplied  e.g. 2018-10-17T18:14:00Z. Deprecated in favor of the 'source' field",
        })
        .exactOptional(),
      digest: z
        .string()
        .meta({
          description:
            "A digest string for an image, maybe a pull string or just a digest. e.g. nginx@sha256:123 or sha256:abc123. If a pull string, it must have same regisry/repo as the tag field. Deprecated in favor of the 'source' field",
        })
        .exactOptional(),
      dockerfile: z
        .string()
        .regex(/^[a-zA-Z0-9+\/=]+$/)
        .meta({
          description:
            "Base64 encoded content of the dockerfile for the image, if available. Deprecated in favor of the 'source' field.",
        })
        .exactOptional(),
      image_type: z
        .string()
        .meta({
          description:
            'Optional. The type of image this is adding, defaults to "docker". This can be ommitted until multiple image types are supported.',
        })
        .exactOptional(),
      source: ImageSourceSchema.exactOptional(),
      tag: z
        .string()
        .meta({
          description:
            "Full pullable tag reference for image. e.g. docker.io/nginx:latest. Deprecated in favor of the 'source' field",
        })
        .exactOptional(),
    }),
  )
  .output(AnchoreImageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteImages = os
  .route({
    method: 'DELETE',
    path: '/images',
    tags: ['Images'],
    summary: 'Bulk mark images for deletion',
    description: 'Delete analysis for image digests in the list asynchronously',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      imageDigests: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ),
      force: z.stringbool().exactOptional(),
    }),
  )
  .output(DeleteImageResponseListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesByIdImageId = os
  .route({
    method: 'GET',
    path: '/images/by_id/{imageId}',
    tags: ['Images'],
    summary: 'Lookup image by docker imageId',
    successDescription: 'Image lookup success',
  })
  .input(z.object({ imageId: z.string() }))
  .output(AnchoreImageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteImagesByIdImageId = os
  .route({
    method: 'DELETE',
    path: '/images/by_id/{imageId}',
    tags: ['Images'],
    summary: 'Delete image by docker imageId',
    successDescription: 'Image deletion success',
  })
  .input(z.object({ imageId: z.string(), force: z.stringbool().exactOptional() }))
  .output(DeleteImageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesByIdImageIdCheck = os
  .route({
    method: 'GET',
    path: '/images/by_id/{imageId}/check',
    tags: ['Images'],
    summary: 'Check policy evaluation status for image',
    description: 'Get the policy evaluation for the given image',
    successDescription: 'Policy evaluation success',
  })
  .input(
    z.object({
      imageId: z.string(),
      policyId: z.string().exactOptional(),
      tag: z.string(),
      detail: z.stringbool().exactOptional(),
      history: z.stringbool().exactOptional(),
    }),
  )
  .output(PolicyEvaluationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesByIdImageIdContent = os
  .route({
    method: 'GET',
    path: '/images/by_id/{imageId}/content',
    tags: ['Images'],
    summary: 'List image content types',
    successDescription: 'Content of specified type from the image',
  })
  .input(z.object({ imageId: z.string() }))
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesByIdImageIdContentFiles = os
  .route({
    method: 'GET',
    path: '/images/by_id/{imageId}/content/files',
    tags: ['Images'],
    summary: 'Get the content of an image by type files',
    successDescription: 'Content of specified type from the image',
  })
  .input(z.object({ imageId: z.string() }))
  .output(ContentFilesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesByIdImageIdContentJava = os
  .route({
    method: 'GET',
    path: '/images/by_id/{imageId}/content/java',
    tags: ['Images'],
    summary: 'Get the content of an image by type java',
    successDescription: 'Content of specified type from the image',
  })
  .input(z.object({ imageId: z.string() }))
  .output(ContentJAVAPackageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesByIdImageIdContentCtype = os
  .route({
    method: 'GET',
    path: '/images/by_id/{imageId}/content/{ctype}',
    tags: ['Images'],
    summary: 'Get the content of an image by type',
    successDescription: 'Content of specified type from the image',
  })
  .input(z.object({ imageId: z.string(), ctype: z.string() }))
  .output(ContentPackageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesByIdImageIdVuln = os
  .route({
    method: 'GET',
    path: '/images/by_id/{imageId}/vuln',
    tags: ['Images'],
    summary: 'Get vulnerability types',
    successDescription: 'Vulnerability listing for the image',
  })
  .input(z.object({ imageId: z.string() }))
  .output(z.array(z.enum(['all', 'os', 'non-os'])))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesByIdImageIdVulnVtype = os
  .route({
    method: 'GET',
    path: '/images/by_id/{imageId}/vuln/{vtype}',
    tags: ['Images'],
    summary: 'Get vulnerabilities by type',
    successDescription: 'Vulnerability listing for the image',
  })
  .input(z.object({ imageId: z.string(), vtype: z.string() }))
  .output(VulnerabilityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesImageDigest = os
  .route({
    method: 'GET',
    path: '/images/{imageDigest}',
    tags: ['Images'],
    summary: 'Get image metadata',
    successDescription: 'Image lookup success',
  })
  .input(z.object({ imageDigest: z.string() }))
  .output(AnchoreImageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteImagesImageDigest = os
  .route({
    method: 'DELETE',
    path: '/images/{imageDigest}',
    tags: ['Images'],
    summary: 'Delete an image analysis',
    successDescription: 'Image deletion success',
  })
  .input(z.object({ imageDigest: z.string(), force: z.stringbool().exactOptional() }))
  .output(DeleteImageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesImageDigestArtifactsFileContentSearch = os
  .route({
    method: 'GET',
    path: '/images/{imageDigest}/artifacts/file_content_search',
    summary: 'Return a list of analyzer artifacts of the specified type',
    successDescription: 'List of file metadata objects',
  })
  .input(z.object({ imageDigest: z.string() }))
  .output(FileContentSearchListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesImageDigestArtifactsRetrievedFiles = os
  .route({
    method: 'GET',
    path: '/images/{imageDigest}/artifacts/retrieved_files',
    summary: 'Return a list of analyzer artifacts of the specified type',
    successDescription: 'List of file metadata objects',
  })
  .input(z.object({ imageDigest: z.string() }))
  .output(RetrievedFileListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesImageDigestArtifactsSecretSearch = os
  .route({
    method: 'GET',
    path: '/images/{imageDigest}/artifacts/secret_search',
    summary: 'Return a list of analyzer artifacts of the specified type',
    successDescription: 'List of file metadata objects',
  })
  .input(z.object({ imageDigest: z.string() }))
  .output(SecretSearchListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesImageDigestCheck = os
  .route({
    method: 'GET',
    path: '/images/{imageDigest}/check',
    tags: ['Images'],
    summary: 'Check policy evaluation status for image',
    description: 'Get the policy evaluation for the given image',
    successDescription: 'Policy evaluation success',
  })
  .input(
    z.object({
      imageDigest: z.string(),
      policyId: z.string().exactOptional(),
      tag: z.string(),
      detail: z.stringbool().exactOptional(),
      history: z.stringbool().exactOptional(),
      interactive: z.stringbool().exactOptional(),
    }),
  )
  .output(PolicyEvaluationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesImageDigestContent = os
  .route({
    method: 'GET',
    path: '/images/{imageDigest}/content',
    tags: ['Images'],
    summary: 'List image content types',
    successDescription: 'Content listing for the image',
  })
  .input(z.object({ imageDigest: z.string() }))
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesImageDigestContentFiles = os
  .route({
    method: 'GET',
    path: '/images/{imageDigest}/content/files',
    tags: ['Images'],
    summary: 'Get the content of an image by type files',
    successDescription: 'Content of specified type from the image',
  })
  .input(z.object({ imageDigest: z.string() }))
  .output(ContentFilesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesImageDigestContentJava = os
  .route({
    method: 'GET',
    path: '/images/{imageDigest}/content/java',
    tags: ['Images'],
    summary: 'Get the content of an image by type java',
    successDescription: 'Content of specified type from the image',
  })
  .input(z.object({ imageDigest: z.string() }))
  .output(ContentJAVAPackageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesImageDigestContentMalware = os
  .route({
    method: 'GET',
    path: '/images/{imageDigest}/content/malware',
    tags: ['Images'],
    summary: 'Get the content of an image by type malware',
    successDescription: 'Content of specified type from the image',
  })
  .input(z.object({ imageDigest: z.string() }))
  .output(ContentMalwareResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesImageDigestContentCtype = os
  .route({
    method: 'GET',
    path: '/images/{imageDigest}/content/{ctype}',
    tags: ['Images'],
    summary: 'Get the content of an image by type',
    successDescription: 'Content of specified type from the image',
  })
  .input(z.object({ imageDigest: z.string(), ctype: z.string() }))
  .output(ContentPackageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesImageDigestMetadata = os
  .route({
    method: 'GET',
    path: '/images/{imageDigest}/metadata',
    tags: ['Images'],
    summary: 'List image metadata types',
    successDescription: 'Metadata listing for the image',
  })
  .input(z.object({ imageDigest: z.string() }))
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesImageDigestMetadataMtype = os
  .route({
    method: 'GET',
    path: '/images/{imageDigest}/metadata/{mtype}',
    tags: ['Images'],
    summary: 'Get the metadata of an image by type',
    successDescription: 'Metadata of specified type from the image',
  })
  .input(z.object({ imageDigest: z.string(), mtype: z.string() }))
  .output(MetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesImageDigestSbomsNative = os
  .route({
    method: 'GET',
    path: '/images/{imageDigest}/sboms/native',
    tags: ['Images'],
    summary: 'Get image sbom in the native Anchore format',
    successDescription: 'Image lookup success',
  })
  .input(z.object({ imageDigest: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesImageDigestVuln = os
  .route({
    method: 'GET',
    path: '/images/{imageDigest}/vuln',
    tags: ['Images'],
    summary: 'Get vulnerability types',
    successDescription: 'Vulnerability listing for the image',
  })
  .input(z.object({ imageDigest: z.string() }))
  .output(z.array(z.enum(['all', 'os', 'non-os'])))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesImageDigestVulnVtype = os
  .route({
    method: 'GET',
    path: '/images/{imageDigest}/vuln/{vtype}',
    tags: ['Images'],
    summary: 'Get vulnerabilities by type',
    successDescription: 'Vulnerability listing for the image',
  })
  .input(
    z.object({
      imageDigest: z.string(),
      vtype: z.string(),
      force_refresh: z.stringbool().exactOptional(),
      vendor_only: z.stringbool().exactOptional(),
    }),
  )
  .output(VulnerabilityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
