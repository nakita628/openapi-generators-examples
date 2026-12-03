import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'history?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fulltag?': type('string'),
      'image_status?': type("'all' | 'active' | 'deleting'"),
      'analysis_status?': type("'not_analyzed' | 'analyzed' | 'analyzing' | 'analysis_failed'"),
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
    type({
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'autosubscribe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'annotations?': type({}).describe(
        'Annotations to be associated with the added image in key/value form',
      ),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "Optional override of the image creation time, only honored when both tag and digest are also supplied  e.g. 2018-10-17T18:14:00Z. Deprecated in favor of the 'source' field",
      ),
      'digest?': type('string').describe(
        "A digest string for an image, maybe a pull string or just a digest. e.g. nginx@sha256:123 or sha256:abc123. If a pull string, it must have same regisry/repo as the tag field. Deprecated in favor of the 'source' field",
      ),
      'dockerfile?': type('string')
        .and(/^[a-zA-Z0-9+\/=]+$/)
        .describe(
          "Base64 encoded content of the dockerfile for the image, if available. Deprecated in favor of the 'source' field.",
        ),
      'image_type?': type('string').describe(
        'Optional. The type of image this is adding, defaults to "docker". This can be ommitted until multiple image types are supported.',
      ),
      'source?': ImageSourceSchema,
      'tag?': type('string').describe(
        "Full pullable tag reference for image. e.g. docker.io/nginx:latest. Deprecated in favor of the 'source' field",
      ),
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
    type({
      imageDigests: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
  .input(type({ imageId: type('string') }))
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
  .input(
    type({
      imageId: type('string'),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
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
    type({
      imageId: type('string'),
      'policyId?': type('string'),
      tag: type('string'),
      'detail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'history?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
  .input(type({ imageId: type('string') }))
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesByIdImageIdContentFiles = os
  .route({
    method: 'GET',
    path: '/images/by_id/{imageId}/content/files',
    tags: ['Images'],
    summary: 'Get the content of an image by type files',
    successDescription: 'Content of specified type from the image',
  })
  .input(type({ imageId: type('string') }))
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
  .input(type({ imageId: type('string') }))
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
  .input(type({ imageId: type('string'), ctype: type('string') }))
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
  .input(type({ imageId: type('string') }))
  .output(type("'all' | 'os' | 'non-os'").array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesByIdImageIdVulnVtype = os
  .route({
    method: 'GET',
    path: '/images/by_id/{imageId}/vuln/{vtype}',
    tags: ['Images'],
    summary: 'Get vulnerabilities by type',
    successDescription: 'Vulnerability listing for the image',
  })
  .input(type({ imageId: type('string'), vtype: type('string') }))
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
  .input(type({ imageDigest: type('string') }))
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
  .input(
    type({
      imageDigest: type('string'),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(DeleteImageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesImageDigestArtifactsFileContentSearch = os
  .route({
    method: 'GET',
    path: '/images/{imageDigest}/artifacts/file_content_search',
    summary: 'Return a list of analyzer artifacts of the specified type',
    successDescription: 'List of file metadata objects',
  })
  .input(type({ imageDigest: type('string') }))
  .output(FileContentSearchListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesImageDigestArtifactsRetrievedFiles = os
  .route({
    method: 'GET',
    path: '/images/{imageDigest}/artifacts/retrieved_files',
    summary: 'Return a list of analyzer artifacts of the specified type',
    successDescription: 'List of file metadata objects',
  })
  .input(type({ imageDigest: type('string') }))
  .output(RetrievedFileListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesImageDigestArtifactsSecretSearch = os
  .route({
    method: 'GET',
    path: '/images/{imageDigest}/artifacts/secret_search',
    summary: 'Return a list of analyzer artifacts of the specified type',
    successDescription: 'List of file metadata objects',
  })
  .input(type({ imageDigest: type('string') }))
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
    type({
      imageDigest: type('string'),
      'policyId?': type('string'),
      tag: type('string'),
      'detail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'history?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'interactive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
  .input(type({ imageDigest: type('string') }))
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesImageDigestContentFiles = os
  .route({
    method: 'GET',
    path: '/images/{imageDigest}/content/files',
    tags: ['Images'],
    summary: 'Get the content of an image by type files',
    successDescription: 'Content of specified type from the image',
  })
  .input(type({ imageDigest: type('string') }))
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
  .input(type({ imageDigest: type('string') }))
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
  .input(type({ imageDigest: type('string') }))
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
  .input(type({ imageDigest: type('string'), ctype: type('string') }))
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
  .input(type({ imageDigest: type('string') }))
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesImageDigestMetadataMtype = os
  .route({
    method: 'GET',
    path: '/images/{imageDigest}/metadata/{mtype}',
    tags: ['Images'],
    summary: 'Get the metadata of an image by type',
    successDescription: 'Metadata of specified type from the image',
  })
  .input(type({ imageDigest: type('string'), mtype: type('string') }))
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
  .input(type({ imageDigest: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesImageDigestVuln = os
  .route({
    method: 'GET',
    path: '/images/{imageDigest}/vuln',
    tags: ['Images'],
    summary: 'Get vulnerability types',
    successDescription: 'Vulnerability listing for the image',
  })
  .input(type({ imageDigest: type('string') }))
  .output(type("'all' | 'os' | 'non-os'").array())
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
    type({
      imageDigest: type('string'),
      vtype: type('string'),
      'force_refresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'vendor_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(VulnerabilityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
