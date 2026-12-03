import { os } from '@orpc/server'
import { type } from 'arktype'

export const getInstances = os
  .route({
    method: 'GET',
    path: '/instances',
    tags: ['Instances'],
    summary: 'List the available instances',
    description: 'List the Orthanc identifiers of all the available DICOM instances',
  })
  .input(
    type({
      'expand?': type('string'),
      'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'requestedTags?': type('string'),
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'since?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(
    type('unknown').describe(
      'JSON array containing either the Orthanc identifiers, or detailed information about the reported instances (if `expand` argument is provided)',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInstances = os
  .route({
    method: 'POST',
    path: '/instances',
    tags: ['Instances'],
    summary: 'Upload DICOM instances',
    description: 'Upload DICOM instances',
  })
  .output(
    type({
      'ID?': type('string').describe('Orthanc identifier of the new instance'),
      'ParentPatient?': type('string').describe('Orthanc identifier of the parent patient'),
      'ParentSeries?': type('string').describe('Orthanc identifier of the parent series'),
      'ParentStudy?': type('string').describe('Orthanc identifier of the parent study'),
      'Path?': type('string').describe('Path to the new instance in the REST API'),
      'Status?': type('string').describe(
        'Can be `Success`, `AlreadyStored`, `Failure`, or `FilteredOut` (removed by some `NewInstanceFilter`)',
      ),
    }).describe(
      'Information about the uploaded instance, or list of information for each uploaded instance in the case of ZIP archive',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesId = os
  .route({
    method: 'GET',
    path: '/instances/{id}',
    tags: ['Instances'],
    summary: 'Get information about some instance',
    description:
      'Get detailed information about the DICOM instance whose Orthanc identifier is provided in the URL',
  })
  .input(
    type({
      id: type('string'),
      'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'requestedTags?': type('string'),
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type('unknown').describe('Information about the DICOM instance'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInstancesId = os
  .route({
    method: 'DELETE',
    path: '/instances/{id}',
    tags: ['Instances'],
    summary: 'Delete some instance',
    description: 'Delete the DICOM instance whose Orthanc identifier is provided in the URL',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInstancesIdAnonymize = os
  .route({
    method: 'POST',
    path: '/instances/{id}/anonymize',
    tags: ['Instances'],
    summary: 'Anonymize instance',
    description:
      'Download an anonymized version of the DICOM instance whose Orthanc identifier is provided in the URL: https://book.orthanc-server.com/users/anonymization.html#anonymization-of-a-single-instance',
  })
  .input(
    type({
      id: type('string'),
      'DicomVersion?': type('string').describe(
        'Version of the DICOM standard to be used for anonymization. Check out configuration option `DeidentifyLogsDicomVersion` for possible values.',
      ),
      'Force?': type('boolean').describe(
        'Allow the modification of tags related to DICOM identifiers, at the risk of breaking the DICOM model of the real world',
      ),
      'Keep?': type('string[]').describe(
        'List of DICOM tags whose value must not be destroyed by the anonymization. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
      ),
      'KeepPrivateTags?': type('boolean').describe(
        'Keep the private tags from the DICOM instances (defaults to `false`)',
      ),
      'KeepSource?': type('boolean').describe(
        'If set to `false`, instructs Orthanc to the remove original resources. By default, the original resources are kept in Orthanc.',
      ),
      'PrivateCreator?': type('string').describe(
        'The private creator to be used for private tags in `Replace`',
      ),
      'Remove?': type('string[]').describe(
        'List of additional tags to be removed from the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
      ),
      'Replace?': type({}).describe(
        'Associative array to change the value of some DICOM tags in the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
      ),
      'Transcode?': type('string').describe(
        'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdAttachments = os
  .route({
    method: 'GET',
    path: '/instances/{id}/attachments',
    tags: ['Instances'],
    summary: 'List attachments',
    description: 'Get the list of attachments that are associated with the given instance',
  })
  .input(type({ id: type('string'), 'full?': type('string') }))
  .output(type('unknown').describe('JSON array containing the names of the attachments'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdAttachmentsName = os
  .route({
    method: 'GET',
    path: '/instances/{id}/attachments/{name}',
    tags: ['Other'],
    summary: 'List operations on attachments',
    description:
      'Get the list of the operations that are available for attachments associated with the given instance',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .output(type('unknown').describe('List of the available operations'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInstancesIdAttachmentsName = os
  .route({
    method: 'PUT',
    path: '/instances/{id}/attachments/{name}',
    tags: ['Instances'],
    summary: 'Set attachment',
    description:
      'Attach a file to the given DICOM instance. This call will fail if trying to modify a system attachment (i.e. whose index is < 1024).',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .output(type('unknown').describe('Empty JSON object in the case of a success'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInstancesIdAttachmentsName = os
  .route({
    method: 'DELETE',
    path: '/instances/{id}/attachments/{name}',
    tags: ['Instances'],
    summary: 'Delete attachment',
    description:
      'Delete an attachment associated with the given DICOM instance. This call will fail if trying to delete a system attachment (i.e. whose index is < 1024).',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInstancesIdAttachmentsNameCompress = os
  .route({
    method: 'POST',
    path: '/instances/{id}/attachments/{name}/compress',
    tags: ['Instances'],
    summary: 'Compress attachment',
    description: 'Change the compression scheme that is used to store an attachment.',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdAttachmentsNameCompressedData = os
  .route({
    method: 'GET',
    path: '/instances/{id}/attachments/{name}/compressed-data',
    tags: ['Instances'],
    summary: 'Get attachment (no decompression)',
    description:
      'Get the (binary) content of one attachment associated with the given instance. The attachment will not be decompressed if `StorageCompression` is `true`.',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdAttachmentsNameCompressedMd5 = os
  .route({
    method: 'GET',
    path: '/instances/{id}/attachments/{name}/compressed-md5',
    tags: ['Instances'],
    summary: 'Get MD5 of attachment on disk',
    description:
      'Get the MD5 hash of one attachment associated with the given instance, as stored on the disk. This is different from `.../md5` iff `EnableStorage` is `true`.',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdAttachmentsNameCompressedSize = os
  .route({
    method: 'GET',
    path: '/instances/{id}/attachments/{name}/compressed-size',
    tags: ['Instances'],
    summary: 'Get size of attachment on disk',
    description:
      'Get the size of one attachment associated with the given instance, as stored on the disk. This is different from `.../size` iff `EnableStorage` is `true`.',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdAttachmentsNameData = os
  .route({
    method: 'GET',
    path: '/instances/{id}/attachments/{name}/data',
    tags: ['Instances'],
    summary: 'Get attachment',
    description: 'Get the (binary) content of one attachment associated with the given instance',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdAttachmentsNameInfo = os
  .route({
    method: 'GET',
    path: '/instances/{id}/attachments/{name}/info',
    tags: ['Instances'],
    summary: 'Get info about the attachment',
    description: 'Get all the information about the attachment associated with the given instance',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .output(type('unknown').describe('JSON object containing the information about the attachment'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdAttachmentsNameIsCompressed = os
  .route({
    method: 'GET',
    path: '/instances/{id}/attachments/{name}/is-compressed',
    tags: ['Instances'],
    summary: 'Is attachment compressed?',
    description: 'Test whether the attachment has been stored as a compressed file on the disk.',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdAttachmentsNameMd5 = os
  .route({
    method: 'GET',
    path: '/instances/{id}/attachments/{name}/md5',
    tags: ['Instances'],
    summary: 'Get MD5 of attachment',
    description: 'Get the MD5 hash of one attachment associated with the given instance',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdAttachmentsNameSize = os
  .route({
    method: 'GET',
    path: '/instances/{id}/attachments/{name}/size',
    tags: ['Instances'],
    summary: 'Get size of attachment',
    description: 'Get the size of one attachment associated with the given instance',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInstancesIdAttachmentsNameUncompress = os
  .route({
    method: 'POST',
    path: '/instances/{id}/attachments/{name}/uncompress',
    tags: ['Instances'],
    summary: 'Uncompress attachment',
    description: 'Change the compression scheme that is used to store an attachment.',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInstancesIdAttachmentsNameVerifyMd5 = os
  .route({
    method: 'POST',
    path: '/instances/{id}/attachments/{name}/verify-md5',
    tags: ['Instances'],
    summary: 'Verify attachment',
    description: 'Verify that the attachment is not corrupted, by validating its MD5 hash',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .output(type('unknown').describe('On success, a valid JSON object is returned'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdContent = os
  .route({
    method: 'GET',
    path: '/instances/{id}/content',
    tags: ['Instances'],
    summary: 'Get raw tag',
    description: 'Get the raw content of one DICOM tag in the hierarchy of DICOM dataset',
  })
  .input(type({ id: type('string'), '...': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInstancesIdExport = os
  .route({
    method: 'POST',
    path: '/instances/{id}/export',
    tags: ['Instances'],
    summary: 'Write DICOM onto filesystem',
    description: 'Write the DICOM file onto the filesystem where Orthanc is running',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdFile = os
  .route({
    method: 'GET',
    path: '/instances/{id}/file',
    tags: ['Instances'],
    summary: 'Download DICOM',
    description: 'Download one DICOM instance',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdFrames = os
  .route({
    method: 'GET',
    path: '/instances/{id}/frames',
    tags: ['Instances'],
    summary: 'List available frames',
    description: 'List the frames that are available in the DICOM instance of interest',
  })
  .input(type({ id: type('string') }))
  .output(type('unknown').describe('The list of the indices of the available frames'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdFramesFrame = os
  .route({
    method: 'GET',
    path: '/instances/{id}/frames/{frame}',
    tags: ['Other'],
    summary: 'List operations',
    description: 'List the available operations under URI `/instances/{id}/frames/{frame}/`',
  })
  .input(type({ frame: type('string'), id: type('string') }))
  .output(type('unknown').describe('List of the available operations'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdFramesFrameImageInt16 = os
  .route({
    method: 'GET',
    path: '/instances/{id}/frames/{frame}/image-int16',
    tags: ['Instances'],
    summary: 'Decode a frame (int16)',
    description:
      "Decode one frame of interest from the given DICOM instance. Pixels of grayscale images are truncated to the [-32768,32767] range. Negative values must be interpreted according to two's complement.",
  })
  .input(
    type({
      frame: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      id: type('string'),
      'quality?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'returnUnsupportedImage?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdFramesFrameImageUint16 = os
  .route({
    method: 'GET',
    path: '/instances/{id}/frames/{frame}/image-uint16',
    tags: ['Instances'],
    summary: 'Decode a frame (uint16)',
    description:
      'Decode one frame of interest from the given DICOM instance. Pixels of grayscale images are truncated to the [0,65535] range.',
  })
  .input(
    type({
      frame: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      id: type('string'),
      'quality?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'returnUnsupportedImage?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdFramesFrameImageUint8 = os
  .route({
    method: 'GET',
    path: '/instances/{id}/frames/{frame}/image-uint8',
    tags: ['Instances'],
    summary: 'Decode a frame (uint8)',
    description:
      'Decode one frame of interest from the given DICOM instance. Pixels of grayscale images are truncated to the [0,255] range.',
  })
  .input(
    type({
      frame: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      id: type('string'),
      'quality?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'returnUnsupportedImage?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdFramesFrameMatlab = os
  .route({
    method: 'GET',
    path: '/instances/{id}/frames/{frame}/matlab',
    tags: ['Instances'],
    summary: 'Decode frame for Matlab',
    description:
      'Decode one frame of interest from the given DICOM instance, and export this frame as a Octave/Matlab matrix to be imported with `eval()`: https://book.orthanc-server.com/faq/matlab.html',
  })
  .input(
    type({
      frame: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      id: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdFramesFrameNumpy = os
  .route({
    method: 'GET',
    path: '/instances/{id}/frames/{frame}/numpy',
    tags: ['Instances'],
    summary: 'Decode frame for numpy',
    description:
      'Decode one frame of interest from the given DICOM instance, for use with numpy in Python. The numpy array has 3 dimensions: (height, width, color channel).',
  })
  .input(
    type({
      frame: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      id: type('string'),
      'compress?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'rescale?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdFramesFramePreview = os
  .route({
    method: 'GET',
    path: '/instances/{id}/frames/{frame}/preview',
    tags: ['Instances'],
    summary: 'Decode a frame (preview)',
    description:
      'Decode one frame of interest from the given DICOM instance. The full dynamic range of grayscale images is rescaled to the [0,255] range.',
  })
  .input(
    type({
      frame: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      id: type('string'),
      'quality?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'returnUnsupportedImage?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdFramesFrameRaw = os
  .route({
    method: 'GET',
    path: '/instances/{id}/frames/{frame}/raw',
    tags: ['Instances'],
    summary: 'Access raw frame',
    description:
      'Access the raw content of one individual frame of the DICOM instance of interest, bypassing image decoding. This is notably useful to access the source files in compressed transfer syntaxes.',
  })
  .input(
    type({
      frame: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      id: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdFramesFrameRawGz = os
  .route({
    method: 'GET',
    path: '/instances/{id}/frames/{frame}/raw.gz',
    tags: ['Instances'],
    summary: 'Access raw frame (compressed)',
    description:
      'Access the raw content of one individual frame of the DICOM instance of interest, bypassing image decoding. This is notably useful to access the source files in compressed transfer syntaxes. The image is compressed using gzip',
  })
  .input(
    type({
      frame: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      id: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdFramesFrameRendered = os
  .route({
    method: 'GET',
    path: '/instances/{id}/frames/{frame}/rendered',
    tags: ['Instances'],
    summary: 'Render a frame',
    description:
      'Render one frame of interest from the given DICOM instance. This function takes scaling into account (`RescaleSlope` and `RescaleIntercept` tags), as well as the default windowing stored in the DICOM file (`WindowCenter` and `WindowWidth`tags), and can be used to resize the resulting image. Color images are not affected by windowing.',
  })
  .input(
    type({
      frame: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      id: type('string'),
      'height?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quality?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'returnUnsupportedImage?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'smooth?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'width?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'window-center?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'window-width?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdHeader = os
  .route({
    method: 'GET',
    path: '/instances/{id}/header',
    tags: ['Instances'],
    summary: 'Get DICOM meta-header',
    description:
      'Get the DICOM tags in the meta-header of the DICOM instance. By default, the `full` format is used, which combines hexadecimal tags with human-readable description.',
  })
  .input(
    type({
      id: type('string'),
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'simplify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type('unknown').describe('JSON object containing the DICOM tags and their associated value'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdImageInt16 = os
  .route({
    method: 'GET',
    path: '/instances/{id}/image-int16',
    tags: ['Instances'],
    summary: 'Decode an image (int16)',
    description:
      "Decode the first frame of the given DICOM instance. Pixels of grayscale images are truncated to the [-32768,32767] range. Negative values must be interpreted according to two's complement.",
  })
  .input(
    type({
      id: type('string'),
      'quality?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'returnUnsupportedImage?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdImageUint16 = os
  .route({
    method: 'GET',
    path: '/instances/{id}/image-uint16',
    tags: ['Instances'],
    summary: 'Decode an image (uint16)',
    description:
      'Decode the first frame of the given DICOM instance. Pixels of grayscale images are truncated to the [0,65535] range.',
  })
  .input(
    type({
      id: type('string'),
      'quality?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'returnUnsupportedImage?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdImageUint8 = os
  .route({
    method: 'GET',
    path: '/instances/{id}/image-uint8',
    tags: ['Instances'],
    summary: 'Decode an image (uint8)',
    description:
      'Decode the first frame of the given DICOM instance. Pixels of grayscale images are truncated to the [0,255] range.',
  })
  .input(
    type({
      id: type('string'),
      'quality?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'returnUnsupportedImage?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdMatlab = os
  .route({
    method: 'GET',
    path: '/instances/{id}/matlab',
    tags: ['Instances'],
    summary: 'Decode frame for Matlab',
    description:
      'Decode the first frame of the given DICOM instance., and export this frame as a Octave/Matlab matrix to be imported with `eval()`: https://book.orthanc-server.com/faq/matlab.html',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdMetadata = os
  .route({
    method: 'GET',
    path: '/instances/{id}/metadata',
    tags: ['Instances'],
    summary: 'List metadata',
    description: 'Get the list of metadata that are associated with the given instance',
  })
  .input(type({ id: type('string'), 'expand?': type('string') }))
  .output(
    type('unknown').describe(
      'JSON array containing the names of the available metadata, or JSON associative array mapping metadata to their values (if `expand` argument is provided)',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdMetadataName = os
  .route({
    method: 'GET',
    path: '/instances/{id}/metadata/{name}',
    tags: ['Instances'],
    summary: 'Get metadata',
    description: 'Get the value of a metadata that is associated with the given instance',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInstancesIdMetadataName = os
  .route({
    method: 'PUT',
    path: '/instances/{id}/metadata/{name}',
    tags: ['Instances'],
    summary: 'Set metadata',
    description:
      'Set the value of some metadata in the given DICOM instance. This call will fail if trying to modify a system metadata (i.e. whose index is < 1024).',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInstancesIdMetadataName = os
  .route({
    method: 'DELETE',
    path: '/instances/{id}/metadata/{name}',
    tags: ['Instances'],
    summary: 'Delete metadata',
    description:
      'Delete some metadata associated with the given DICOM instance. This call will fail if trying to delete a system metadata (i.e. whose index is < 1024).',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInstancesIdModify = os
  .route({
    method: 'POST',
    path: '/instances/{id}/modify',
    tags: ['Instances'],
    summary: 'Modify instance',
    description:
      'Download a modified version of the DICOM instance whose Orthanc identifier is provided in the URL: https://book.orthanc-server.com/users/anonymization.html#modification-of-a-single-instance',
  })
  .input(
    type({
      id: type('string'),
      'Force?': type('boolean').describe(
        'Allow the modification of tags related to DICOM identifiers, at the risk of breaking the DICOM model of the real world',
      ),
      'Keep?': type('string[]').describe(
        'Keep the original value of the specified tags, to be chosen among the `StudyInstanceUID`, `SeriesInstanceUID` and `SOPInstanceUID` tags. Avoid this feature as much as possible, as this breaks the DICOM model of the real world.',
      ),
      'KeepSource?': type('boolean').describe(
        'If set to `false`, instructs Orthanc to the remove original resources. By default, the original resources are kept in Orthanc.',
      ),
      'PrivateCreator?': type('string').describe(
        'The private creator to be used for private tags in `Replace`',
      ),
      'Remove?': type('string[]').describe(
        'List of tags that must be removed from the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
      ),
      'RemovePrivateTags?': type('boolean').describe(
        'Remove the private tags from the DICOM instances (defaults to `false`)',
      ),
      'Replace?': type({}).describe(
        'Associative array to change the value of some DICOM tags in the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
      ),
      'Transcode?': type('string').describe(
        'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdModule = os
  .route({
    method: 'GET',
    path: '/instances/{id}/module',
    tags: ['Instances'],
    summary: 'Get instance module',
    description:
      'Get the instance module of the DICOM instance whose Orthanc identifier is provided in the URL',
  })
  .input(
    type({
      id: type('string'),
      'ignore-length?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'simplify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type('unknown').describe('Information about the DICOM instance'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdNumpy = os
  .route({
    method: 'GET',
    path: '/instances/{id}/numpy',
    tags: ['Instances'],
    summary: 'Decode instance for numpy',
    description:
      'Decode the given DICOM instance, for use with numpy in Python. The numpy array has 4 dimensions: (frame, height, width, color channel).',
  })
  .input(
    type({
      id: type('string'),
      'compress?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'rescale?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdPatient = os
  .route({
    method: 'GET',
    path: '/instances/{id}/patient',
    tags: ['Instances'],
    summary: 'Get parent patient',
    description:
      'Get detailed information about the parent patient of the DICOM instance whose Orthanc identifier is provided in the URL',
  })
  .input(
    type({
      id: type('string'),
      'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'requestedTags?': type('string'),
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type('unknown').describe('Information about the parent DICOM patient'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdPdf = os
  .route({
    method: 'GET',
    path: '/instances/{id}/pdf',
    tags: ['Instances'],
    summary: 'Get embedded PDF',
    description:
      "Get the PDF file that is embedded in one DICOM instance. If the DICOM instance doesn't contain the `EncapsulatedDocument` tag or if the `MIMETypeOfEncapsulatedDocument` tag doesn't correspond to the PDF type, a `404` HTTP error is raised.",
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdPreview = os
  .route({
    method: 'GET',
    path: '/instances/{id}/preview',
    tags: ['Instances'],
    summary: 'Decode an image (preview)',
    description:
      'Decode the first frame of the given DICOM instance. The full dynamic range of grayscale images is rescaled to the [0,255] range.',
  })
  .input(
    type({
      id: type('string'),
      'quality?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'returnUnsupportedImage?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInstancesIdReconstruct = os
  .route({
    method: 'POST',
    path: '/instances/{id}/reconstruct',
    tags: ['Instances'],
    summary: 'Reconstruct tags & optionally files of instance',
    description:
      'Reconstruct the main DICOM tags in DB of the instance whose Orthanc identifier is provided in the URL. This is useful if child studies/series/instances have inconsistent values for higher-level tags, in order to force Orthanc to use the value from the resource of interest. Beware that this is a time-consuming operation, as all the children DICOM instances will be parsed again, and the Orthanc index will be updated accordingly.',
  })
  .input(
    type({
      id: type('string'),
      'ReconstructFiles?': type('boolean').describe(
        "Also reconstruct the files of the resources (e.g: apply IngestTranscoding, StorageCompression). 'false' by default. (New in Orthanc 1.11.0)",
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdRendered = os
  .route({
    method: 'GET',
    path: '/instances/{id}/rendered',
    tags: ['Instances'],
    summary: 'Render an image',
    description:
      'Render the first frame of the given DICOM instance. This function takes scaling into account (`RescaleSlope` and `RescaleIntercept` tags), as well as the default windowing stored in the DICOM file (`WindowCenter` and `WindowWidth`tags), and can be used to resize the resulting image. Color images are not affected by windowing.',
  })
  .input(
    type({
      id: type('string'),
      'height?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quality?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'returnUnsupportedImage?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'smooth?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'width?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'window-center?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'window-width?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdSeries = os
  .route({
    method: 'GET',
    path: '/instances/{id}/series',
    tags: ['Instances'],
    summary: 'Get parent series',
    description:
      'Get detailed information about the parent series of the DICOM instance whose Orthanc identifier is provided in the URL',
  })
  .input(
    type({
      id: type('string'),
      'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'requestedTags?': type('string'),
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type('unknown').describe('Information about the parent DICOM series'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdSimplifiedTags = os
  .route({
    method: 'GET',
    path: '/instances/{id}/simplified-tags',
    tags: ['Instances'],
    summary: 'Get human-readable tags',
    description:
      'Get the DICOM tags in human-readable format (same as the `/instances/{id}/tags?simplify` route)',
  })
  .input(
    type({
      id: type('string'),
      'ignore-length?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(
    type('unknown').describe('JSON object containing the DICOM tags and their associated value'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdStatistics = os
  .route({
    method: 'GET',
    path: '/instances/{id}/statistics',
    tags: ['Instances'],
    summary: 'Get instance statistics',
    description: 'Get statistics about the given instance',
  })
  .input(type({ id: type('string') }))
  .output(
    type({
      'DicomDiskSize?': type('string').describe(
        'Size on the disk of the DICOM instances associated with the instance, expressed in bytes',
      ),
      'DicomDiskSizeMB?': type('number').describe(
        'Size on the disk of the DICOM instances associated with the instance, expressed in megabytes (MB)',
      ),
      'DicomUncompressedSize?': type('string').describe(
        'Size on the disk of the uncompressed DICOM instances associated with the instance, expressed in bytes',
      ),
      'DicomUncompressedSizeMB?': type('number').describe(
        'Size on the disk of the uncompressed DICOM instances associated with the instance, expressed in megabytes (MB)',
      ),
      'DiskSize?': type('string').describe(
        'Size of the instance on the disk in bytes, expressed as a string for 64bit compatibility with JSON',
      ),
      'DiskSizeMB?': type('number').describe(
        'Size of the instance on the disk, expressed in megabytes (MB)',
      ),
      'UncompressedSize?': type('string').describe(
        'Size of the instance after decompression in bytes, expressed as a string for 64bit compatibility with JSON',
      ),
      'UncompressedSizeMB?': type('number').describe(
        'Size of the instance after decompression, expressed in megabytes (MB). This is different from `DiskSizeMB` iff `StorageCompression` is `true`.',
      ),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdStudy = os
  .route({
    method: 'GET',
    path: '/instances/{id}/study',
    tags: ['Instances'],
    summary: 'Get parent study',
    description:
      'Get detailed information about the parent study of the DICOM instance whose Orthanc identifier is provided in the URL',
  })
  .input(
    type({
      id: type('string'),
      'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'requestedTags?': type('string'),
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type('unknown').describe('Information about the parent DICOM study'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdTags = os
  .route({
    method: 'GET',
    path: '/instances/{id}/tags',
    tags: ['Instances'],
    summary: 'Get DICOM tags',
    description:
      'Get the DICOM tags in the specified format. By default, the `full` format is used, which combines hexadecimal tags with human-readable description.',
  })
  .input(
    type({
      id: type('string'),
      'ignore-length?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'simplify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type('unknown').describe('JSON object containing the DICOM tags and their associated value'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
