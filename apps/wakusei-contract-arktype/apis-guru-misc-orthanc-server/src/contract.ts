import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getChanges: oc
    .route({
      method: 'GET',
      path: '/changes',
      tags: ['Tracking changes'],
      summary: 'List changes',
      description:
        'Whenever Orthanc receives a new DICOM instance, this event is recorded in the so-called _Changes Log_. This enables remote scripts to react to the arrival of new DICOM resources. A typical application is auto-routing, where an external script waits for a new DICOM instance to arrive into Orthanc, then forward this instance to another modality.',
    })
    .input(
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'since?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(
      type({
        'Changes?': type(type({})).array().describe('The individual changes'),
        'Done?': type('boolean').describe(
          'Whether the last reported change is the last of the full history',
        ),
        'Last?': type('number').describe(
          'The index of the last reported change, can be used for the `since` argument in subsequent calls to this route',
        ),
      }).describe('The list of changes'),
    ),
  deleteChanges: oc.route({
    method: 'DELETE',
    path: '/changes',
    tags: ['Tracking changes'],
    summary: 'Clear changes',
    description: 'Clear the full history stored in the changes log',
  }),
  getExports: oc
    .route({
      method: 'GET',
      path: '/exports',
      tags: ['Tracking changes'],
      summary: 'List exports',
      description:
        'For medical traceability, Orthanc can be configured to store a log of all the resources that have been exported to remote modalities. In auto-routing scenarios, it is important to prevent this log to grow indefinitely as incoming instances are routed. You can either disable this logging by setting the option `LogExportedResources` to `false` in the configuration file, or periodically clear this log by `DELETE`-ing this URI. This route might be removed in future versions of Orthanc.',
    })
    .input(
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'since?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(type('unknown').describe('The list of exports')),
  deleteExports: oc.route({
    method: 'DELETE',
    path: '/exports',
    tags: ['Tracking changes'],
    summary: 'Clear exports',
    description: 'Clear the full history stored in the exports log',
  }),
  getInstances: oc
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
    ),
  postInstances: oc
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
    ),
  getInstancesId: oc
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
    .output(type('unknown').describe('Information about the DICOM instance')),
  deleteInstancesId: oc
    .route({
      method: 'DELETE',
      path: '/instances/{id}',
      tags: ['Instances'],
      summary: 'Delete some instance',
      description: 'Delete the DICOM instance whose Orthanc identifier is provided in the URL',
    })
    .input(type({ id: type('string') })),
  postInstancesIdAnonymize: oc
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
    ),
  getInstancesIdAttachments: oc
    .route({
      method: 'GET',
      path: '/instances/{id}/attachments',
      tags: ['Instances'],
      summary: 'List attachments',
      description: 'Get the list of attachments that are associated with the given instance',
    })
    .input(type({ id: type('string'), 'full?': type('string') }))
    .output(type('unknown').describe('JSON array containing the names of the attachments')),
  getInstancesIdAttachmentsName: oc
    .route({
      method: 'GET',
      path: '/instances/{id}/attachments/{name}',
      tags: ['Other'],
      summary: 'List operations on attachments',
      description:
        'Get the list of the operations that are available for attachments associated with the given instance',
    })
    .input(type({ id: type('string'), name: type('string') }))
    .output(type('unknown').describe('List of the available operations')),
  putInstancesIdAttachmentsName: oc
    .route({
      method: 'PUT',
      path: '/instances/{id}/attachments/{name}',
      tags: ['Instances'],
      summary: 'Set attachment',
      description:
        'Attach a file to the given DICOM instance. This call will fail if trying to modify a system attachment (i.e. whose index is < 1024).',
    })
    .input(type({ id: type('string'), name: type('string') }))
    .output(type('unknown').describe('Empty JSON object in the case of a success')),
  deleteInstancesIdAttachmentsName: oc
    .route({
      method: 'DELETE',
      path: '/instances/{id}/attachments/{name}',
      tags: ['Instances'],
      summary: 'Delete attachment',
      description:
        'Delete an attachment associated with the given DICOM instance. This call will fail if trying to delete a system attachment (i.e. whose index is < 1024).',
    })
    .input(type({ id: type('string'), name: type('string') })),
  postInstancesIdAttachmentsNameCompress: oc
    .route({
      method: 'POST',
      path: '/instances/{id}/attachments/{name}/compress',
      tags: ['Instances'],
      summary: 'Compress attachment',
      description: 'Change the compression scheme that is used to store an attachment.',
    })
    .input(type({ id: type('string'), name: type('string') })),
  getInstancesIdAttachmentsNameCompressedData: oc
    .route({
      method: 'GET',
      path: '/instances/{id}/attachments/{name}/compressed-data',
      tags: ['Instances'],
      summary: 'Get attachment (no decompression)',
      description:
        'Get the (binary) content of one attachment associated with the given instance. The attachment will not be decompressed if `StorageCompression` is `true`.',
    })
    .input(type({ id: type('string'), name: type('string') })),
  getInstancesIdAttachmentsNameCompressedMd5: oc
    .route({
      method: 'GET',
      path: '/instances/{id}/attachments/{name}/compressed-md5',
      tags: ['Instances'],
      summary: 'Get MD5 of attachment on disk',
      description:
        'Get the MD5 hash of one attachment associated with the given instance, as stored on the disk. This is different from `.../md5` iff `EnableStorage` is `true`.',
    })
    .input(type({ id: type('string'), name: type('string') })),
  getInstancesIdAttachmentsNameCompressedSize: oc
    .route({
      method: 'GET',
      path: '/instances/{id}/attachments/{name}/compressed-size',
      tags: ['Instances'],
      summary: 'Get size of attachment on disk',
      description:
        'Get the size of one attachment associated with the given instance, as stored on the disk. This is different from `.../size` iff `EnableStorage` is `true`.',
    })
    .input(type({ id: type('string'), name: type('string') })),
  getInstancesIdAttachmentsNameData: oc
    .route({
      method: 'GET',
      path: '/instances/{id}/attachments/{name}/data',
      tags: ['Instances'],
      summary: 'Get attachment',
      description: 'Get the (binary) content of one attachment associated with the given instance',
    })
    .input(type({ id: type('string'), name: type('string') })),
  getInstancesIdAttachmentsNameInfo: oc
    .route({
      method: 'GET',
      path: '/instances/{id}/attachments/{name}/info',
      tags: ['Instances'],
      summary: 'Get info about the attachment',
      description:
        'Get all the information about the attachment associated with the given instance',
    })
    .input(type({ id: type('string'), name: type('string') }))
    .output(
      type('unknown').describe('JSON object containing the information about the attachment'),
    ),
  getInstancesIdAttachmentsNameIsCompressed: oc
    .route({
      method: 'GET',
      path: '/instances/{id}/attachments/{name}/is-compressed',
      tags: ['Instances'],
      summary: 'Is attachment compressed?',
      description: 'Test whether the attachment has been stored as a compressed file on the disk.',
    })
    .input(type({ id: type('string'), name: type('string') })),
  getInstancesIdAttachmentsNameMd5: oc
    .route({
      method: 'GET',
      path: '/instances/{id}/attachments/{name}/md5',
      tags: ['Instances'],
      summary: 'Get MD5 of attachment',
      description: 'Get the MD5 hash of one attachment associated with the given instance',
    })
    .input(type({ id: type('string'), name: type('string') })),
  getInstancesIdAttachmentsNameSize: oc
    .route({
      method: 'GET',
      path: '/instances/{id}/attachments/{name}/size',
      tags: ['Instances'],
      summary: 'Get size of attachment',
      description: 'Get the size of one attachment associated with the given instance',
    })
    .input(type({ id: type('string'), name: type('string') })),
  postInstancesIdAttachmentsNameUncompress: oc
    .route({
      method: 'POST',
      path: '/instances/{id}/attachments/{name}/uncompress',
      tags: ['Instances'],
      summary: 'Uncompress attachment',
      description: 'Change the compression scheme that is used to store an attachment.',
    })
    .input(type({ id: type('string'), name: type('string') })),
  postInstancesIdAttachmentsNameVerifyMd5: oc
    .route({
      method: 'POST',
      path: '/instances/{id}/attachments/{name}/verify-md5',
      tags: ['Instances'],
      summary: 'Verify attachment',
      description: 'Verify that the attachment is not corrupted, by validating its MD5 hash',
    })
    .input(type({ id: type('string'), name: type('string') }))
    .output(type('unknown').describe('On success, a valid JSON object is returned')),
  getInstancesIdContent: oc
    .route({
      method: 'GET',
      path: '/instances/{id}/content',
      tags: ['Instances'],
      summary: 'Get raw tag',
      description: 'Get the raw content of one DICOM tag in the hierarchy of DICOM dataset',
    })
    .input(type({ id: type('string'), '...': type('string') })),
  postInstancesIdExport: oc
    .route({
      method: 'POST',
      path: '/instances/{id}/export',
      tags: ['Instances'],
      summary: 'Write DICOM onto filesystem',
      description: 'Write the DICOM file onto the filesystem where Orthanc is running',
    })
    .input(type({ id: type('string') })),
  getInstancesIdFile: oc
    .route({
      method: 'GET',
      path: '/instances/{id}/file',
      tags: ['Instances'],
      summary: 'Download DICOM',
      description: 'Download one DICOM instance',
    })
    .input(type({ id: type('string') })),
  getInstancesIdFrames: oc
    .route({
      method: 'GET',
      path: '/instances/{id}/frames',
      tags: ['Instances'],
      summary: 'List available frames',
      description: 'List the frames that are available in the DICOM instance of interest',
    })
    .input(type({ id: type('string') }))
    .output(type('unknown').describe('The list of the indices of the available frames')),
  getInstancesIdFramesFrame: oc
    .route({
      method: 'GET',
      path: '/instances/{id}/frames/{frame}',
      tags: ['Other'],
      summary: 'List operations',
      description: 'List the available operations under URI `/instances/{id}/frames/{frame}/`',
    })
    .input(type({ frame: type('string'), id: type('string') }))
    .output(type('unknown').describe('List of the available operations')),
  getInstancesIdFramesFrameImageInt16: oc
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
    ),
  getInstancesIdFramesFrameImageUint16: oc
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
    ),
  getInstancesIdFramesFrameImageUint8: oc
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
    ),
  getInstancesIdFramesFrameMatlab: oc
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
    ),
  getInstancesIdFramesFrameNumpy: oc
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
    ),
  getInstancesIdFramesFramePreview: oc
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
    ),
  getInstancesIdFramesFrameRaw: oc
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
    ),
  getInstancesIdFramesFrameRawGz: oc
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
    ),
  getInstancesIdFramesFrameRendered: oc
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
    ),
  getInstancesIdHeader: oc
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
    ),
  getInstancesIdImageInt16: oc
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
    ),
  getInstancesIdImageUint16: oc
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
    ),
  getInstancesIdImageUint8: oc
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
    ),
  getInstancesIdMatlab: oc
    .route({
      method: 'GET',
      path: '/instances/{id}/matlab',
      tags: ['Instances'],
      summary: 'Decode frame for Matlab',
      description:
        'Decode the first frame of the given DICOM instance., and export this frame as a Octave/Matlab matrix to be imported with `eval()`: https://book.orthanc-server.com/faq/matlab.html',
    })
    .input(type({ id: type('string') })),
  getInstancesIdMetadata: oc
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
    ),
  getInstancesIdMetadataName: oc
    .route({
      method: 'GET',
      path: '/instances/{id}/metadata/{name}',
      tags: ['Instances'],
      summary: 'Get metadata',
      description: 'Get the value of a metadata that is associated with the given instance',
    })
    .input(type({ id: type('string'), name: type('string') })),
  putInstancesIdMetadataName: oc
    .route({
      method: 'PUT',
      path: '/instances/{id}/metadata/{name}',
      tags: ['Instances'],
      summary: 'Set metadata',
      description:
        'Set the value of some metadata in the given DICOM instance. This call will fail if trying to modify a system metadata (i.e. whose index is < 1024).',
    })
    .input(type({ id: type('string'), name: type('string') })),
  deleteInstancesIdMetadataName: oc
    .route({
      method: 'DELETE',
      path: '/instances/{id}/metadata/{name}',
      tags: ['Instances'],
      summary: 'Delete metadata',
      description:
        'Delete some metadata associated with the given DICOM instance. This call will fail if trying to delete a system metadata (i.e. whose index is < 1024).',
    })
    .input(type({ id: type('string'), name: type('string') })),
  postInstancesIdModify: oc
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
    ),
  getInstancesIdModule: oc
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
    .output(type('unknown').describe('Information about the DICOM instance')),
  getInstancesIdNumpy: oc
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
    ),
  getInstancesIdPatient: oc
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
    .output(type('unknown').describe('Information about the parent DICOM patient')),
  getInstancesIdPdf: oc
    .route({
      method: 'GET',
      path: '/instances/{id}/pdf',
      tags: ['Instances'],
      summary: 'Get embedded PDF',
      description:
        "Get the PDF file that is embedded in one DICOM instance. If the DICOM instance doesn't contain the `EncapsulatedDocument` tag or if the `MIMETypeOfEncapsulatedDocument` tag doesn't correspond to the PDF type, a `404` HTTP error is raised.",
    })
    .input(type({ id: type('string') })),
  getInstancesIdPreview: oc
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
    ),
  postInstancesIdReconstruct: oc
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
    ),
  getInstancesIdRendered: oc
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
    ),
  getInstancesIdSeries: oc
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
    .output(type('unknown').describe('Information about the parent DICOM series')),
  getInstancesIdSimplifiedTags: oc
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
    ),
  getInstancesIdStatistics: oc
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
    ),
  getInstancesIdStudy: oc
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
    .output(type('unknown').describe('Information about the parent DICOM study')),
  getInstancesIdTags: oc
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
    ),
  getJobs: oc
    .route({
      method: 'GET',
      path: '/jobs',
      tags: ['Jobs'],
      summary: 'List jobs',
      description: 'List all the available jobs',
    })
    .input(type({ 'expand?': type('string') }))
    .output(
      type('unknown').describe(
        'JSON array containing either the jobs identifiers, or detailed information about the reported jobs (if `expand` argument is provided)',
      ),
    ),
  getJobsId: oc
    .route({
      method: 'GET',
      path: '/jobs/{id}',
      tags: ['Jobs'],
      summary: 'Get job',
      description:
        'Retrieve detailed information about the job whose identifier is provided in the URL: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    })
    .input(type({ id: type('string') }))
    .output(type('unknown').describe('JSON object detailing the job')),
  postJobsIdCancel: oc
    .route({
      method: 'POST',
      path: '/jobs/{id}/cancel',
      tags: ['Jobs'],
      summary: 'Cancel job',
      description:
        'Cancel the job whose identifier is provided in the URL. Check out the Orthanc Book for more information about the state machine applicable to jobs: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    })
    .input(type({ id: type('string') }))
    .output(type('unknown').describe('Empty JSON object in the case of a success')),
  postJobsIdPause: oc
    .route({
      method: 'POST',
      path: '/jobs/{id}/pause',
      tags: ['Jobs'],
      summary: 'Pause job',
      description:
        'Pause the job whose identifier is provided in the URL. Check out the Orthanc Book for more information about the state machine applicable to jobs: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    })
    .input(type({ id: type('string') }))
    .output(type('unknown').describe('Empty JSON object in the case of a success')),
  postJobsIdResubmit: oc
    .route({
      method: 'POST',
      path: '/jobs/{id}/resubmit',
      tags: ['Jobs'],
      summary: 'Resubmit job',
      description:
        'Resubmit the job whose identifier is provided in the URL. Check out the Orthanc Book for more information about the state machine applicable to jobs: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    })
    .input(type({ id: type('string') }))
    .output(type('unknown').describe('Empty JSON object in the case of a success')),
  postJobsIdResume: oc
    .route({
      method: 'POST',
      path: '/jobs/{id}/resume',
      tags: ['Jobs'],
      summary: 'Resume job',
      description:
        'Resume the job whose identifier is provided in the URL. Check out the Orthanc Book for more information about the state machine applicable to jobs: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    })
    .input(type({ id: type('string') }))
    .output(type('unknown').describe('Empty JSON object in the case of a success')),
  getJobsIdKey: oc
    .route({
      method: 'GET',
      path: '/jobs/{id}/{key}',
      tags: ['Jobs'],
      summary: 'Get job output',
      description:
        'Retrieve some output produced by a job. As of Orthanc 1.8.2, only the jobs that generate a DICOMDIR media or a ZIP archive provide such an output (with `key` equals to `archive`).',
    })
    .input(type({ id: type('string'), key: type('string') })),
  getModalities: oc
    .route({
      method: 'GET',
      path: '/modalities',
      tags: ['Networking'],
      summary: 'List DICOM modalities',
      description:
        'List all the DICOM modalities that are known to Orthanc. This corresponds either to the content of the `DicomModalities` configuration option, or to the information stored in the database if `DicomModalitiesInDatabase` is `true`.',
    })
    .input(type({ 'expand?': type('string') }))
    .output(
      type('unknown').describe(
        'JSON array containing either the identifiers of the modalities, or detailed information about the modalities (if `expand` argument is provided)',
      ),
    ),
  getModalitiesId: oc
    .route({
      method: 'GET',
      path: '/modalities/{id}',
      tags: ['Networking'],
      summary: 'List operations on modality',
      description: 'List the operations that are available for a DICOM modality.',
    })
    .input(type({ id: type('string') }))
    .output(type('unknown').describe('List of the available operations')),
  putModalitiesId: oc
    .route({
      method: 'PUT',
      path: '/modalities/{id}',
      tags: ['Networking'],
      summary: 'Update DICOM modality',
      description:
        'Define a new DICOM modality, or update an existing one. This change is permanent iff. `DicomModalitiesInDatabase` is `true`, otherwise it is lost at the next restart of Orthanc.',
    })
    .input(
      type({
        id: type('string'),
        'AET?': type('string').describe('AET of the remote DICOM modality'),
        'AllowEcho?': type('boolean').describe(
          'Whether to accept C-ECHO SCU commands issued by the remote modality',
        ),
        'AllowFind?': type('boolean').describe(
          'Whether to accept C-FIND SCU commands issued by the remote modality',
        ),
        'AllowFindWorklist?': type('boolean').describe(
          'Whether to accept C-FIND SCU commands for worklists issued by the remote modality',
        ),
        'AllowGet?': type('boolean').describe(
          'Whether to accept C-GET SCU commands issued by the remote modality',
        ),
        'AllowMove?': type('boolean').describe(
          'Whether to accept C-MOVE SCU commands issued by the remote modality',
        ),
        'AllowStorageCommitment?': type('boolean').describe(
          'Whether to accept storage commitment requests issued by the remote modality',
        ),
        'AllowStore?': type('boolean').describe(
          'Whether to accept C-STORE SCU commands issued by the remote modality',
        ),
        'AllowTranscoding?': type('boolean').describe(
          'Whether to allow transcoding for operations initiated by this modality. This option applies to Orthanc C-GET SCP and to Orthanc C-STORE SCU. It only has an effect if the global option `EnableTranscoding` is set to `true`.',
        ),
        'Host?': type('string').describe(
          'Host address of the remote DICOM modality (typically, an IP address)',
        ),
        'Manufacturer?': type('string').describe(
          'Manufacturer of the remote DICOM modality (check configuration option `DicomModalities` for possible values',
        ),
        'Port?': type('number').describe('TCP port of the remote DICOM modality'),
        'UseDicomTls?': type('boolean').describe(
          'Whether to use DICOM TLS in the SCU connection initiated by Orthanc (new in Orthanc 1.9.0)',
        ),
      }),
    ),
  deleteModalitiesId: oc
    .route({
      method: 'DELETE',
      path: '/modalities/{id}',
      tags: ['Networking'],
      summary: 'Delete DICOM modality',
      description:
        'Delete one DICOM modality. This change is permanent iff. `DicomModalitiesInDatabase` is `true`, otherwise it is lost at the next restart of Orthanc.',
    })
    .input(type({ id: type('string') })),
  getModalitiesIdConfiguration: oc
    .route({
      method: 'GET',
      path: '/modalities/{id}/configuration',
      tags: ['Networking'],
      summary: 'Get modality configuration',
      description: 'Get detailed information about the configuration of some DICOM modality',
    })
    .input(type({ id: type('string') }))
    .output(type('unknown').describe('Configuration of the modality')),
  postModalitiesIdEcho: oc
    .route({
      method: 'POST',
      path: '/modalities/{id}/echo',
      tags: ['Networking'],
      summary: 'Trigger C-ECHO SCU',
      description:
        'Trigger C-ECHO SCU command against the DICOM modality whose identifier is provided in URL: https://book.orthanc-server.com/users/rest.html#performing-c-echo',
    })
    .input(
      type({
        id: type('string'),
        'CheckFind?': type('boolean').describe(
          'Issue a dummy C-FIND command after the C-GET SCU, in order to check whether the remote modality knows about Orthanc. This field defaults to the value of the `DicomEchoChecksFind` configuration option. New in Orthanc 1.8.1.',
        ),
        'Timeout?': type('number').describe('Timeout for the C-ECHO command, in seconds'),
      }),
    ),
  postModalitiesIdFind: oc
    .route({
      method: 'POST',
      path: '/modalities/{id}/find',
      tags: ['Networking'],
      summary: 'Hierarchical C-FIND SCU',
      description:
        'Trigger a sequence of C-FIND SCU commands against the DICOM modality whose identifier is provided in URL, in order to discover a hierarchy of matching patients/studies/series. Deprecated in favor of `/modalities/{id}/query`.',
      deprecated: true,
    })
    .input(type({ id: type('string') }))
    .output(
      type('unknown').describe(
        'JSON array describing the DICOM tags of the matching patients, embedding the matching studies, then the matching series.',
      ),
    ),
  postModalitiesIdFindInstance: oc
    .route({
      method: 'POST',
      path: '/modalities/{id}/find-instance',
      tags: ['Networking'],
      summary: 'C-FIND SCU for instances',
      description:
        'Trigger C-FIND SCU command against the DICOM modality whose identifier is provided in URL, in order to find an instance. Deprecated in favor of `/modalities/{id}/query`.',
      deprecated: true,
    })
    .input(type({ id: type('string') }))
    .output(
      type('unknown').describe('JSON array describing the DICOM tags of the matching instances'),
    ),
  postModalitiesIdFindPatient: oc
    .route({
      method: 'POST',
      path: '/modalities/{id}/find-patient',
      tags: ['Networking'],
      summary: 'C-FIND SCU for patients',
      description:
        'Trigger C-FIND SCU command against the DICOM modality whose identifier is provided in URL, in order to find a patient. Deprecated in favor of `/modalities/{id}/query`.',
      deprecated: true,
    })
    .input(type({ id: type('string') }))
    .output(
      type('unknown').describe('JSON array describing the DICOM tags of the matching patients'),
    ),
  postModalitiesIdFindSeries: oc
    .route({
      method: 'POST',
      path: '/modalities/{id}/find-series',
      tags: ['Networking'],
      summary: 'C-FIND SCU for series',
      description:
        'Trigger C-FIND SCU command against the DICOM modality whose identifier is provided in URL, in order to find a series. Deprecated in favor of `/modalities/{id}/query`.',
      deprecated: true,
    })
    .input(type({ id: type('string') }))
    .output(
      type('unknown').describe('JSON array describing the DICOM tags of the matching series'),
    ),
  postModalitiesIdFindStudy: oc
    .route({
      method: 'POST',
      path: '/modalities/{id}/find-study',
      tags: ['Networking'],
      summary: 'C-FIND SCU for studies',
      description:
        'Trigger C-FIND SCU command against the DICOM modality whose identifier is provided in URL, in order to find a study. Deprecated in favor of `/modalities/{id}/query`.',
      deprecated: true,
    })
    .input(type({ id: type('string') }))
    .output(
      type('unknown').describe('JSON array describing the DICOM tags of the matching studies'),
    ),
  postModalitiesIdFindWorklist: oc
    .route({
      method: 'POST',
      path: '/modalities/{id}/find-worklist',
      tags: ['Networking'],
      summary: 'C-FIND SCU for worklist',
      description:
        'Trigger C-FIND SCU command against the remote worklists of the DICOM modality whose identifier is provided in URL',
    })
    .input(
      type({
        id: type('string'),
        'Full?': type('boolean').describe(
          'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
        ),
        'Query?': type({}).describe(
          'Associative array containing the filter on the values of the DICOM tags',
        ),
        'Short?': type('boolean').describe(
          'If set to `true`, report the DICOM tags in hexadecimal format',
        ),
      }),
    )
    .output(
      type('unknown').describe('JSON array describing the DICOM tags of the matching worklists'),
    ),
  postModalitiesIdMove: oc
    .route({
      method: 'POST',
      path: '/modalities/{id}/move',
      tags: ['Networking'],
      summary: 'Trigger C-MOVE SCU',
      description:
        'Start a C-MOVE SCU command as a job, in order to drive the execution of a sequence of C-STORE commands by some remote DICOM modality whose identifier is provided in the URL: https://book.orthanc-server.com/users/rest.html#performing-c-move',
    })
    .input(
      type({
        id: type('string'),
        'Asynchronous?': type('boolean').describe(
          'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
        ),
        'Level?': type('string').describe(
          'Level of the query (`Patient`, `Study`, `Series` or `Instance`)',
        ),
        'LocalAet?': type('string').describe(
          'Local AET that is used for this commands, defaults to `DicomAet` configuration option. Ignored if `DicomModalities` already sets `LocalAet` for this modality.',
        ),
        'Permissive?': type('boolean').describe(
          'If `true`, ignore errors during the individual steps of the job.',
        ),
        'Priority?': type('number').describe(
          'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
        ),
        'Resources?': type(type({}))
          .array()
          .describe('List of queries identifying all the DICOM resources to be sent'),
        'Synchronous?': type('boolean').describe(
          'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
        ),
        'TargetAet?': type('string').describe(
          'Target AET that will be used by the remote DICOM modality as a target for its C-STORE SCU commands, defaults to `DicomAet` configuration option in order to do a simple query/retrieve',
        ),
        'Timeout?': type('number').describe('Timeout for the C-MOVE command, in seconds'),
      }),
    )
    .output(
      type({
        'ID?': type('string').describe('In asynchronous mode, identifier of the job'),
        'Path?': type('string').describe(
          'In asynchronous mode, path to access the job in the REST API',
        ),
      }).describe(''),
    ),
  postModalitiesIdQuery: oc
    .route({
      method: 'POST',
      path: '/modalities/{id}/query',
      tags: ['Networking'],
      summary: 'Trigger C-FIND SCU',
      description:
        'Trigger C-FIND SCU command against the DICOM modality whose identifier is provided in URL: https://book.orthanc-server.com/users/rest.html#performing-query-retrieve-c-find-and-find-with-rest',
    })
    .input(
      type({
        id: type('string'),
        'Level?': type('string').describe(
          'Level of the query (`Patient`, `Study`, `Series` or `Instance`)',
        ),
        'LocalAet?': type('string').describe(
          'Local AET that is used for this commands, defaults to `DicomAet` configuration option. Ignored if `DicomModalities` already sets `LocalAet` for this modality.',
        ),
        'Normalize?': type('boolean').describe(
          'Whether to normalize the query, i.e. whether to wipe out from the query, the DICOM tags that are not applicable for the query-retrieve level of interest',
        ),
        'Query?': type({}).describe(
          'Associative array containing the filter on the values of the DICOM tags',
        ),
        'Timeout?': type('number').describe(
          'Timeout for the C-FIND command and subsequent C-MOVE retrievals, in seconds (new in Orthanc 1.9.1)',
        ),
      }),
    )
    .output(
      type({
        'ID?': type({}).describe('Identifier of the query, to be used with `/queries/{id}`'),
        'Path?': type({}).describe('Root path to the query in the REST API'),
      }).describe(''),
    ),
  postModalitiesIdStorageCommitment: oc
    .route({
      method: 'POST',
      path: '/modalities/{id}/storage-commitment',
      tags: ['Networking'],
      summary: 'Trigger storage commitment request',
      description:
        'Trigger a storage commitment request to some remote DICOM modality whose identifier is provided in the URL: https://book.orthanc-server.com/users/storage-commitment.html#storage-commitment-scu',
    })
    .input(
      type({
        id: type('string'),
        'DicomInstances?': type(type({}))
          .array()
          .describe(
            'List of DICOM resources that are not necessarily stored within Orthanc, but that must be checked by storage commitment. This is a list of JSON objects that must contain the `SOPClassUID` and `SOPInstanceUID` fields.',
          ),
        'Resources?': type('string[]').describe(
          'List of the Orthanc identifiers of the DICOM resources to be checked by storage commitment',
        ),
        'Timeout?': type('number').describe(
          'Timeout for the storage commitment command (new in Orthanc 1.9.1)',
        ),
      }),
    )
    .output(
      type({
        'ID?': type({}).describe(
          'Identifier of the storage commitment report, to be used with `/storage-commitment/{id}`',
        ),
        'Path?': type({}).describe('Root path to the storage commitment report in the REST API'),
      }).describe(''),
    ),
  postModalitiesIdStore: oc
    .route({
      method: 'POST',
      path: '/modalities/{id}/store',
      tags: ['Networking'],
      summary: 'Trigger C-STORE SCU',
      description:
        'Start a C-STORE SCU command as a job, in order to send DICOM resources stored locally to some remote DICOM modality whose identifier is provided in the URL: https://book.orthanc-server.com/users/rest.html#rest-store-scu',
    })
    .input(
      type({
        id: type('string'),
        'Asynchronous?': type('boolean').describe(
          'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
        ),
        'CalledAet?': type('string').describe(
          'Called AET that is used for this commands, defaults to `AET` configuration option. Allows you to overwrite the destination AET for a specific operation.',
        ),
        'Host?': type('string').describe(
          'Host that is used for this commands, defaults to `Host` configuration option. Allows you to overwrite the destination host for a specific operation.',
        ),
        'LocalAet?': type('string').describe(
          'Local AET that is used for this commands, defaults to `DicomAet` configuration option. Ignored if `DicomModalities` already sets `LocalAet` for this modality.',
        ),
        'MoveOriginatorAet?': type('string').describe(
          'Move originator AET that is used for this commands, in order to fake a C-MOVE SCU',
        ),
        'MoveOriginatorID?': type('number').describe(
          'Move originator ID that is used for this commands, in order to fake a C-MOVE SCU',
        ),
        'Permissive?': type('boolean').describe(
          'If `true`, ignore errors during the individual steps of the job.',
        ),
        'Port?': type('number').describe(
          'Port that is used for this commands, defaults to `Port` configuration option. Allows you to overwrite the destination port for a specific operation.',
        ),
        'Priority?': type('number').describe(
          'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
        ),
        'Resources?': type('string[]').describe(
          'List of the Orthanc identifiers of all the DICOM resources to be sent',
        ),
        'StorageCommitment?': type('boolean').describe(
          'Whether to chain C-STORE with DICOM storage commitment to validate the success of the transmission: https://book.orthanc-server.com/users/storage-commitment.html#chaining-c-store-with-storage-commitment',
        ),
        'Synchronous?': type('boolean').describe(
          'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
        ),
        'Timeout?': type('number').describe('Timeout for the C-STORE command, in seconds'),
      }),
    )
    .output(
      type({
        'ID?': type('string').describe('In asynchronous mode, identifier of the job'),
        'Path?': type('string').describe(
          'In asynchronous mode, path to access the job in the REST API',
        ),
      }).describe(''),
    ),
  postModalitiesIdStoreStraight: oc
    .route({
      method: 'POST',
      path: '/modalities/{id}/store-straight',
      tags: ['Networking'],
      summary: 'Straight C-STORE SCU',
      description:
        'Synchronously send the DICOM instance in the POST body to the remote DICOM modality whose identifier is provided in URL, without having to first store it locally within Orthanc. This is an alternative to command-line tools such as `storescu` from DCMTK or dcm4che.',
    })
    .input(type({ id: type('string') }))
    .output(
      type({
        'SOPClassUID?': type('string').describe(
          'SOP class UID of the DICOM instance, if the C-STORE SCU has succeeded',
        ),
        'SOPInstanceUID?': type('string').describe(
          'SOP instance UID of the DICOM instance, if the C-STORE SCU has succeeded',
        ),
      }).describe(''),
    ),
  getPatients: oc
    .route({
      method: 'GET',
      path: '/patients',
      tags: ['Patients'],
      summary: 'List the available patients',
      description: 'List the Orthanc identifiers of all the available DICOM patients',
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
        'JSON array containing either the Orthanc identifiers, or detailed information about the reported patients (if `expand` argument is provided)',
      ),
    ),
  getPatientsId: oc
    .route({
      method: 'GET',
      path: '/patients/{id}',
      tags: ['Patients'],
      summary: 'Get information about some patient',
      description:
        'Get detailed information about the DICOM patient whose Orthanc identifier is provided in the URL',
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
    .output(type('unknown').describe('Information about the DICOM patient')),
  deletePatientsId: oc
    .route({
      method: 'DELETE',
      path: '/patients/{id}',
      tags: ['Patients'],
      summary: 'Delete some patient',
      description: 'Delete the DICOM patient whose Orthanc identifier is provided in the URL',
    })
    .input(type({ id: type('string') })),
  postPatientsIdAnonymize: oc
    .route({
      method: 'POST',
      path: '/patients/{id}/anonymize',
      tags: ['Patients'],
      summary: 'Anonymize patient',
      description:
        'Start a job that will anonymize all the DICOM instances within the patient whose identifier is provided in the URL. The modified DICOM instances will be stored into a brand new patient, whose Orthanc identifiers will be returned by the job. https://book.orthanc-server.com/users/anonymization.html#anonymization-of-patients-studies-or-series',
    })
    .input(
      type({
        id: type('string'),
        'Asynchronous?': type('boolean').describe(
          'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
        ),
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
        'Permissive?': type('boolean').describe(
          'If `true`, ignore errors during the individual steps of the job.',
        ),
        'Priority?': type('number').describe(
          'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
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
        'Synchronous?': type('boolean').describe(
          'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
        ),
        'Transcode?': type('string').describe(
          'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
        ),
      }),
    )
    .output(
      type({
        'ID?': type('string').describe('In asynchronous mode, identifier of the job'),
        'Path?': type('string').describe(
          'In asynchronous mode, path to access the job in the REST API',
        ),
      }).describe(''),
    ),
  getPatientsIdArchive: oc
    .route({
      method: 'GET',
      path: '/patients/{id}/archive',
      tags: ['Patients'],
      summary: 'Create ZIP archive',
      description:
        'Synchronously create a ZIP archive containing the DICOM patient whose Orthanc identifier is provided in the URL. This flavor is synchronous, which might *not* be desirable to archive large amount of data, as it might lead to network timeouts. Prefer the asynchronous version using `POST` method.',
    })
    .input(type({ id: type('string'), 'filename?': type('string'), 'transcode?': type('string') })),
  postPatientsIdArchive: oc
    .route({
      method: 'POST',
      path: '/patients/{id}/archive',
      tags: ['Patients'],
      summary: 'Create ZIP archive',
      description:
        'Create a ZIP archive containing the DICOM patient whose Orthanc identifier is provided in the URL',
    })
    .input(
      type({
        id: type('string'),
        'Asynchronous?': type('boolean').describe(
          'If `true`, create the archive in asynchronous mode, which means that a job is submitted to create the archive in background.',
        ),
        'Priority?': type('number').describe(
          'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
        ),
        'Synchronous?': type('boolean').describe(
          'If `true`, create the archive in synchronous mode, which means that the HTTP answer will directly contain the ZIP file. This is the default, easy behavior. However, if global configuration option "SynchronousZipStream" is set to "false", asynchronous transfers should be preferred for large amount of data, as the creation of the temporary file might lead to network timeouts.',
        ),
        'Transcode?': type('string').describe(
          'If present, the DICOM files in the archive will be transcoded to the provided transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
        ),
      }),
    )
    .output(
      type({
        'ID?': type('string').describe('Identifier of the job'),
        'Path?': type('string').describe('Path to access the job in the REST API'),
      }).describe(
        'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
      ),
    ),
  getPatientsIdAttachments: oc
    .route({
      method: 'GET',
      path: '/patients/{id}/attachments',
      tags: ['Patients'],
      summary: 'List attachments',
      description: 'Get the list of attachments that are associated with the given patient',
    })
    .input(type({ id: type('string'), 'full?': type('string') }))
    .output(type('unknown').describe('JSON array containing the names of the attachments')),
  getPatientsIdAttachmentsName: oc
    .route({
      method: 'GET',
      path: '/patients/{id}/attachments/{name}',
      tags: ['Other'],
      summary: 'List operations on attachments',
      description:
        'Get the list of the operations that are available for attachments associated with the given patient',
    })
    .input(type({ id: type('string'), name: type('string') }))
    .output(type('unknown').describe('List of the available operations')),
  putPatientsIdAttachmentsName: oc
    .route({
      method: 'PUT',
      path: '/patients/{id}/attachments/{name}',
      tags: ['Patients'],
      summary: 'Set attachment',
      description:
        'Attach a file to the given DICOM patient. This call will fail if trying to modify a system attachment (i.e. whose index is < 1024).',
    })
    .input(type({ id: type('string'), name: type('string') }))
    .output(type('unknown').describe('Empty JSON object in the case of a success')),
  deletePatientsIdAttachmentsName: oc
    .route({
      method: 'DELETE',
      path: '/patients/{id}/attachments/{name}',
      tags: ['Patients'],
      summary: 'Delete attachment',
      description:
        'Delete an attachment associated with the given DICOM patient. This call will fail if trying to delete a system attachment (i.e. whose index is < 1024).',
    })
    .input(type({ id: type('string'), name: type('string') })),
  postPatientsIdAttachmentsNameCompress: oc
    .route({
      method: 'POST',
      path: '/patients/{id}/attachments/{name}/compress',
      tags: ['Patients'],
      summary: 'Compress attachment',
      description: 'Change the compression scheme that is used to store an attachment.',
    })
    .input(type({ id: type('string'), name: type('string') })),
  getPatientsIdAttachmentsNameCompressedData: oc
    .route({
      method: 'GET',
      path: '/patients/{id}/attachments/{name}/compressed-data',
      tags: ['Patients'],
      summary: 'Get attachment (no decompression)',
      description:
        'Get the (binary) content of one attachment associated with the given patient. The attachment will not be decompressed if `StorageCompression` is `true`.',
    })
    .input(type({ id: type('string'), name: type('string') })),
  getPatientsIdAttachmentsNameCompressedMd5: oc
    .route({
      method: 'GET',
      path: '/patients/{id}/attachments/{name}/compressed-md5',
      tags: ['Patients'],
      summary: 'Get MD5 of attachment on disk',
      description:
        'Get the MD5 hash of one attachment associated with the given patient, as stored on the disk. This is different from `.../md5` iff `EnableStorage` is `true`.',
    })
    .input(type({ id: type('string'), name: type('string') })),
  getPatientsIdAttachmentsNameCompressedSize: oc
    .route({
      method: 'GET',
      path: '/patients/{id}/attachments/{name}/compressed-size',
      tags: ['Patients'],
      summary: 'Get size of attachment on disk',
      description:
        'Get the size of one attachment associated with the given patient, as stored on the disk. This is different from `.../size` iff `EnableStorage` is `true`.',
    })
    .input(type({ id: type('string'), name: type('string') })),
  getPatientsIdAttachmentsNameData: oc
    .route({
      method: 'GET',
      path: '/patients/{id}/attachments/{name}/data',
      tags: ['Patients'],
      summary: 'Get attachment',
      description: 'Get the (binary) content of one attachment associated with the given patient',
    })
    .input(type({ id: type('string'), name: type('string') })),
  getPatientsIdAttachmentsNameInfo: oc
    .route({
      method: 'GET',
      path: '/patients/{id}/attachments/{name}/info',
      tags: ['Patients'],
      summary: 'Get info about the attachment',
      description: 'Get all the information about the attachment associated with the given patient',
    })
    .input(type({ id: type('string'), name: type('string') }))
    .output(
      type('unknown').describe('JSON object containing the information about the attachment'),
    ),
  getPatientsIdAttachmentsNameIsCompressed: oc
    .route({
      method: 'GET',
      path: '/patients/{id}/attachments/{name}/is-compressed',
      tags: ['Patients'],
      summary: 'Is attachment compressed?',
      description: 'Test whether the attachment has been stored as a compressed file on the disk.',
    })
    .input(type({ id: type('string'), name: type('string') })),
  getPatientsIdAttachmentsNameMd5: oc
    .route({
      method: 'GET',
      path: '/patients/{id}/attachments/{name}/md5',
      tags: ['Patients'],
      summary: 'Get MD5 of attachment',
      description: 'Get the MD5 hash of one attachment associated with the given patient',
    })
    .input(type({ id: type('string'), name: type('string') })),
  getPatientsIdAttachmentsNameSize: oc
    .route({
      method: 'GET',
      path: '/patients/{id}/attachments/{name}/size',
      tags: ['Patients'],
      summary: 'Get size of attachment',
      description: 'Get the size of one attachment associated with the given patient',
    })
    .input(type({ id: type('string'), name: type('string') })),
  postPatientsIdAttachmentsNameUncompress: oc
    .route({
      method: 'POST',
      path: '/patients/{id}/attachments/{name}/uncompress',
      tags: ['Patients'],
      summary: 'Uncompress attachment',
      description: 'Change the compression scheme that is used to store an attachment.',
    })
    .input(type({ id: type('string'), name: type('string') })),
  postPatientsIdAttachmentsNameVerifyMd5: oc
    .route({
      method: 'POST',
      path: '/patients/{id}/attachments/{name}/verify-md5',
      tags: ['Patients'],
      summary: 'Verify attachment',
      description: 'Verify that the attachment is not corrupted, by validating its MD5 hash',
    })
    .input(type({ id: type('string'), name: type('string') }))
    .output(type('unknown').describe('On success, a valid JSON object is returned')),
  getPatientsIdInstances: oc
    .route({
      method: 'GET',
      path: '/patients/{id}/instances',
      tags: ['Patients'],
      summary: 'Get child instances',
      description:
        'Get detailed information about the child instances of the DICOM patient whose Orthanc identifier is provided in the URL',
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
    .output(
      type('unknown').describe('JSON array containing information about the child DICOM instances'),
    ),
  getPatientsIdInstancesTags: oc
    .route({
      method: 'GET',
      path: '/patients/{id}/instances-tags',
      tags: ['Patients'],
      summary: 'Get tags of instances',
      description:
        'Get the tags of all the child instances of the DICOM patient whose Orthanc identifier is provided in the URL',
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
      type('unknown').describe(
        'JSON object associating the Orthanc identifiers of the instances, with the values of their DICOM tags',
      ),
    ),
  getPatientsIdMedia: oc
    .route({
      method: 'GET',
      path: '/patients/{id}/media',
      tags: ['Patients'],
      summary: 'Create DICOMDIR media',
      description:
        'Synchronously create a DICOMDIR media containing the DICOM patient whose Orthanc identifier is provided in the URL. This flavor is synchronous, which might *not* be desirable to archive large amount of data, as it might lead to network timeouts. Prefer the asynchronous version using `POST` method.',
    })
    .input(
      type({
        id: type('string'),
        'extended?': type('string'),
        'filename?': type('string'),
        'transcode?': type('string'),
      }),
    ),
  postPatientsIdMedia: oc
    .route({
      method: 'POST',
      path: '/patients/{id}/media',
      tags: ['Patients'],
      summary: 'Create DICOMDIR media',
      description:
        'Create a DICOMDIR media containing the DICOM patient whose Orthanc identifier is provided in the URL',
    })
    .input(
      type({
        id: type('string'),
        'Asynchronous?': type('boolean').describe(
          'If `true`, create the archive in asynchronous mode, which means that a job is submitted to create the archive in background.',
        ),
        'Extended?': type('boolean').describe(
          'If `true`, will include additional tags such as `SeriesDescription`, leading to a so-called *extended DICOMDIR*. Default value is `false`.',
        ),
        'Priority?': type('number').describe(
          'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
        ),
        'Synchronous?': type('boolean').describe(
          'If `true`, create the archive in synchronous mode, which means that the HTTP answer will directly contain the ZIP file. This is the default, easy behavior. However, if global configuration option "SynchronousZipStream" is set to "false", asynchronous transfers should be preferred for large amount of data, as the creation of the temporary file might lead to network timeouts.',
        ),
        'Transcode?': type('string').describe(
          'If present, the DICOM files in the archive will be transcoded to the provided transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
        ),
      }),
    )
    .output(
      type({
        'ID?': type('string').describe('Identifier of the job'),
        'Path?': type('string').describe('Path to access the job in the REST API'),
      }).describe(
        'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
      ),
    ),
  getPatientsIdMetadata: oc
    .route({
      method: 'GET',
      path: '/patients/{id}/metadata',
      tags: ['Patients'],
      summary: 'List metadata',
      description: 'Get the list of metadata that are associated with the given patient',
    })
    .input(type({ id: type('string'), 'expand?': type('string') }))
    .output(
      type('unknown').describe(
        'JSON array containing the names of the available metadata, or JSON associative array mapping metadata to their values (if `expand` argument is provided)',
      ),
    ),
  getPatientsIdMetadataName: oc
    .route({
      method: 'GET',
      path: '/patients/{id}/metadata/{name}',
      tags: ['Patients'],
      summary: 'Get metadata',
      description: 'Get the value of a metadata that is associated with the given patient',
    })
    .input(type({ id: type('string'), name: type('string') })),
  putPatientsIdMetadataName: oc
    .route({
      method: 'PUT',
      path: '/patients/{id}/metadata/{name}',
      tags: ['Patients'],
      summary: 'Set metadata',
      description:
        'Set the value of some metadata in the given DICOM patient. This call will fail if trying to modify a system metadata (i.e. whose index is < 1024).',
    })
    .input(type({ id: type('string'), name: type('string') })),
  deletePatientsIdMetadataName: oc
    .route({
      method: 'DELETE',
      path: '/patients/{id}/metadata/{name}',
      tags: ['Patients'],
      summary: 'Delete metadata',
      description:
        'Delete some metadata associated with the given DICOM patient. This call will fail if trying to delete a system metadata (i.e. whose index is < 1024).',
    })
    .input(type({ id: type('string'), name: type('string') })),
  postPatientsIdModify: oc
    .route({
      method: 'POST',
      path: '/patients/{id}/modify',
      tags: ['Patients'],
      summary: 'Modify patient',
      description:
        'Start a job that will modify all the DICOM instances within the patient whose identifier is provided in the URL. The modified DICOM instances will be stored into a brand new patient, whose Orthanc identifiers will be returned by the job. https://book.orthanc-server.com/users/anonymization.html#modification-of-studies-or-series',
    })
    .input(
      type({
        id: type('string'),
        'Asynchronous?': type('boolean').describe(
          'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
        ),
        'Force?': type('boolean').describe(
          'Allow the modification of tags related to DICOM identifiers, at the risk of breaking the DICOM model of the real world',
        ),
        'Keep?': type('string[]').describe(
          'Keep the original value of the specified tags, to be chosen among the `StudyInstanceUID`, `SeriesInstanceUID` and `SOPInstanceUID` tags. Avoid this feature as much as possible, as this breaks the DICOM model of the real world.',
        ),
        'KeepSource?': type('boolean').describe(
          'If set to `false`, instructs Orthanc to the remove original resources. By default, the original resources are kept in Orthanc.',
        ),
        'Permissive?': type('boolean').describe(
          'If `true`, ignore errors during the individual steps of the job.',
        ),
        'Priority?': type('number').describe(
          'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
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
        'Synchronous?': type('boolean').describe(
          'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
        ),
        'Transcode?': type('string').describe(
          'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
        ),
      }),
    )
    .output(
      type({
        'ID?': type('string').describe('In asynchronous mode, identifier of the job'),
        'Path?': type('string').describe(
          'In asynchronous mode, path to access the job in the REST API',
        ),
      }).describe(''),
    ),
  getPatientsIdModule: oc
    .route({
      method: 'GET',
      path: '/patients/{id}/module',
      tags: ['Patients'],
      summary: 'Get patient module',
      description:
        'Get the patient module of the DICOM patient whose Orthanc identifier is provided in the URL',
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
    .output(type('unknown').describe('Information about the DICOM patient')),
  getPatientsIdProtected: oc
    .route({
      method: 'GET',
      path: '/patients/{id}/protected',
      tags: ['Patients'],
      summary: 'Is the patient protected against recycling?',
      description: 'Is the patient protected against recycling?',
    })
    .input(type({ id: type('string') })),
  putPatientsIdProtected: oc
    .route({
      method: 'PUT',
      path: '/patients/{id}/protected',
      tags: ['Patients'],
      summary: 'Protect one patient against recycling',
      description: 'Check out configuration options `MaximumStorageSize` and `MaximumPatientCount`',
    })
    .input(type({ id: type('string') })),
  postPatientsIdReconstruct: oc
    .route({
      method: 'POST',
      path: '/patients/{id}/reconstruct',
      tags: ['Patients'],
      summary: 'Reconstruct tags & optionally files of patient',
      description:
        'Reconstruct the main DICOM tags in DB of the patient whose Orthanc identifier is provided in the URL. This is useful if child studies/series/instances have inconsistent values for higher-level tags, in order to force Orthanc to use the value from the resource of interest. Beware that this is a time-consuming operation, as all the children DICOM instances will be parsed again, and the Orthanc index will be updated accordingly.',
    })
    .input(
      type({
        id: type('string'),
        'ReconstructFiles?': type('boolean').describe(
          "Also reconstruct the files of the resources (e.g: apply IngestTranscoding, StorageCompression). 'false' by default. (New in Orthanc 1.11.0)",
        ),
      }),
    ),
  getPatientsIdSeries: oc
    .route({
      method: 'GET',
      path: '/patients/{id}/series',
      tags: ['Patients'],
      summary: 'Get child series',
      description:
        'Get detailed information about the child series of the DICOM patient whose Orthanc identifier is provided in the URL',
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
    .output(
      type('unknown').describe('JSON array containing information about the child DICOM series'),
    ),
  getPatientsIdSharedTags: oc
    .route({
      method: 'GET',
      path: '/patients/{id}/shared-tags',
      tags: ['Patients'],
      summary: 'Get shared tags',
      description:
        'Extract the DICOM tags whose value is constant across all the child instances of the DICOM patient whose Orthanc identifier is provided in the URL',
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
    .output(type('unknown').describe('JSON object containing the values of the DICOM tags')),
  getPatientsIdStatistics: oc
    .route({
      method: 'GET',
      path: '/patients/{id}/statistics',
      tags: ['Patients'],
      summary: 'Get patient statistics',
      description: 'Get statistics about the given patient',
    })
    .input(type({ id: type('string') }))
    .output(
      type({
        'CountInstances?': type('number').describe('Number of child instances within this patient'),
        'CountSeries?': type('number').describe('Number of child series within this patient'),
        'CountStudies?': type('number').describe('Number of child studies within this patient'),
        'DicomDiskSize?': type('string').describe(
          'Size on the disk of the DICOM instances associated with the patient, expressed in bytes',
        ),
        'DicomDiskSizeMB?': type('number').describe(
          'Size on the disk of the DICOM instances associated with the patient, expressed in megabytes (MB)',
        ),
        'DicomUncompressedSize?': type('string').describe(
          'Size on the disk of the uncompressed DICOM instances associated with the patient, expressed in bytes',
        ),
        'DicomUncompressedSizeMB?': type('number').describe(
          'Size on the disk of the uncompressed DICOM instances associated with the patient, expressed in megabytes (MB)',
        ),
        'DiskSize?': type('string').describe(
          'Size of the patient on the disk in bytes, expressed as a string for 64bit compatibility with JSON',
        ),
        'DiskSizeMB?': type('number').describe(
          'Size of the patient on the disk, expressed in megabytes (MB)',
        ),
        'UncompressedSize?': type('string').describe(
          'Size of the patient after decompression in bytes, expressed as a string for 64bit compatibility with JSON',
        ),
        'UncompressedSizeMB?': type('number').describe(
          'Size of the patient after decompression, expressed in megabytes (MB). This is different from `DiskSizeMB` iff `StorageCompression` is `true`.',
        ),
      }).describe(''),
    ),
  getPatientsIdStudies: oc
    .route({
      method: 'GET',
      path: '/patients/{id}/studies',
      tags: ['Patients'],
      summary: 'Get child studies',
      description:
        'Get detailed information about the child studies of the DICOM patient whose Orthanc identifier is provided in the URL',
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
    .output(
      type('unknown').describe('JSON array containing information about the child DICOM studies'),
    ),
  getPeers: oc
    .route({
      method: 'GET',
      path: '/peers',
      tags: ['Networking'],
      summary: 'List Orthanc peers',
      description:
        'List all the Orthanc peers that are known to Orthanc. This corresponds either to the content of the `OrthancPeers` configuration option, or to the information stored in the database if `OrthancPeersInDatabase` is `true`.',
    })
    .input(type({ 'expand?': type('string') }))
    .output(
      type('unknown').describe(
        'JSON array containing either the identifiers of the peers, or detailed information about the peers (if `expand` argument is provided)',
      ),
    ),
  getPeersId: oc
    .route({
      method: 'GET',
      path: '/peers/{id}',
      tags: ['Networking'],
      summary: 'List operations on peer',
      description: 'List the operations that are available for an Orthanc peer.',
    })
    .input(type({ id: type('string') }))
    .output(type('unknown').describe('List of the available operations')),
  putPeersId: oc
    .route({
      method: 'PUT',
      path: '/peers/{id}',
      tags: ['Networking'],
      summary: 'Update Orthanc peer',
      description:
        'Define a new Orthanc peer, or update an existing one. This change is permanent iff. `OrthancPeersInDatabase` is `true`, otherwise it is lost at the next restart of Orthanc.',
    })
    .input(
      type({
        id: type('string'),
        'CertificateFile?': type('string').describe('SSL certificate for the HTTPS connections'),
        'CertificateKeyFile?': type('string').describe(
          'Key file for the SSL certificate for the HTTPS connections',
        ),
        'CertificateKeyPassword?': type('string').describe(
          'Key password for the SSL certificate for the HTTPS connections',
        ),
        'HttpHeaders?': type({}).describe(
          'HTTP headers to be used for the connections to the remote peer',
        ),
        'Password?': type('string').describe('Password for the credentials'),
        'URL?': type('string').describe(
          'URL of the root of the REST API of the remote Orthanc peer, for instance `http://localhost:8042/`',
        ),
        'Username?': type('string').describe('Username for the credentials'),
      }),
    ),
  deletePeersId: oc
    .route({
      method: 'DELETE',
      path: '/peers/{id}',
      tags: ['Networking'],
      summary: 'Delete Orthanc peer',
      description:
        'Delete one Orthanc peer. This change is permanent iff. `OrthancPeersInDatabase` is `true`, otherwise it is lost at the next restart of Orthanc.',
    })
    .input(type({ id: type('string') })),
  getPeersIdConfiguration: oc
    .route({
      method: 'GET',
      path: '/peers/{id}/configuration',
      tags: ['Networking'],
      summary: 'Get peer configuration',
      description: 'Get detailed information about the configuration of some Orthanc peer',
    })
    .input(type({ id: type('string') }))
    .output(type('unknown').describe('Configuration of the peer')),
  postPeersIdStore: oc
    .route({
      method: 'POST',
      path: '/peers/{id}/store',
      tags: ['Networking'],
      summary: 'Send to Orthanc peer',
      description:
        'Send DICOM resources stored locally to some remote Orthanc peer whose identifier is provided in the URL: https://book.orthanc-server.com/users/rest.html#sending-one-resource',
    })
    .input(
      type({
        id: type('string'),
        'Asynchronous?': type('boolean').describe(
          'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
        ),
        'Compress?': type('boolean').describe(
          'Whether to compress the DICOM instances using gzip before the actual sending',
        ),
        'Permissive?': type('boolean').describe(
          'If `true`, ignore errors during the individual steps of the job.',
        ),
        'Priority?': type('number').describe(
          'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
        ),
        'Resources?': type('string[]').describe(
          'List of the Orthanc identifiers of all the DICOM resources to be sent',
        ),
        'Synchronous?': type('boolean').describe(
          'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
        ),
        'Transcode?': type('string').describe(
          'Transcode to the provided DICOM transfer syntax before the actual sending',
        ),
      }),
    )
    .output(
      type({
        'ID?': type('string').describe('In asynchronous mode, identifier of the job'),
        'Path?': type('string').describe(
          'In asynchronous mode, path to access the job in the REST API',
        ),
      }).describe(''),
    ),
  postPeersIdStoreStraight: oc
    .route({
      method: 'POST',
      path: '/peers/{id}/store-straight',
      tags: ['Networking'],
      summary: 'Straight store to peer',
      description:
        'Synchronously send the DICOM instance in the POST body to the Orthanc peer whose identifier is provided in URL, without having to first store it locally within Orthanc. This is an alternative to command-line tools such as `curl`.',
    })
    .input(type({ id: type('string') }))
    .output(
      type({
        'ID?': type('string').describe(
          'Orthanc identifier of the DICOM instance in the remote Orthanc peer',
        ),
        'ParentPatient?': type('string').describe(
          'Orthanc identifier of the parent patient in the remote Orthanc peer',
        ),
        'ParentSeries?': type('string').describe(
          'Orthanc identifier of the parent series in the remote Orthanc peer',
        ),
        'ParentStudy?': type('string').describe(
          'Orthanc identifier of the parent study in the remote Orthanc peer',
        ),
        'Path?': type('string').describe('Path to the DICOM instance in the remote Orthanc server'),
        'Status?': type('string').describe('Status of the store operation'),
      }).describe(''),
    ),
  getPeersIdSystem: oc
    .route({
      method: 'GET',
      path: '/peers/{id}/system',
      tags: ['Networking'],
      summary: 'Get peer system information',
      description:
        'Get system information about some Orthanc peer. This corresponds to doing a `GET` request against the `/system` URI of the remote peer. This route can be used to test connectivity.',
    })
    .input(type({ id: type('string') }))
    .output(type('unknown').describe('System information about the peer')),
  getPlugins: oc
    .route({
      method: 'GET',
      path: '/plugins',
      tags: ['System'],
      summary: 'List plugins',
      description: 'List all the installed plugins',
    })
    .output(
      type('unknown').describe('JSON array containing the identifiers of the installed plugins'),
    ),
  getPluginsExplorerJs: oc.route({
    method: 'GET',
    path: '/plugins/explorer.js',
    tags: ['System'],
    summary: 'JavaScript extensions to Orthanc Explorer',
    description:
      'Get the JavaScript extensions that are installed by all the plugins using the `OrthancPluginExtendOrthancExplorer()` function of the plugin SDK. This route is for internal use of Orthanc Explorer.',
  }),
  getPluginsId: oc
    .route({
      method: 'GET',
      path: '/plugins/{id}',
      tags: ['System'],
      summary: 'Get plugin',
      description:
        'Get system information about the plugin whose identifier is provided in the URL',
    })
    .input(type({ id: type('string') }))
    .output(type('unknown').describe('JSON object containing information about the plugin')),
  getQueries: oc
    .route({
      method: 'GET',
      path: '/queries',
      tags: ['Networking'],
      summary: 'List query/retrieve operations',
      description:
        'List the identifiers of all the query/retrieve operations on DICOM modalities, as initiated by calls to `/modalities/{id}/query`. The length of this list is bounded by the `QueryRetrieveSize` configuration option of Orthanc. https://book.orthanc-server.com/users/rest.html#performing-query-retrieve-c-find-and-find-with-rest',
    })
    .output(type('unknown').describe('JSON array containing the identifiers')),
  getQueriesId: oc
    .route({
      method: 'GET',
      path: '/queries/{id}',
      tags: ['Networking'],
      summary: 'List operations on a query',
      description:
        'List the available operations for the query/retrieve operation whose identifier is provided in the URL',
    })
    .input(type({ id: type('string') }))
    .output(type('unknown').describe('JSON array containing the list of operations')),
  deleteQueriesId: oc
    .route({
      method: 'DELETE',
      path: '/queries/{id}',
      tags: ['Networking'],
      summary: 'Delete a query',
      description: 'Delete the query/retrieve operation whose identifier is provided in the URL',
    })
    .input(type({ id: type('string') })),
  getQueriesIdAnswers: oc
    .route({
      method: 'GET',
      path: '/queries/{id}/answers',
      tags: ['Networking'],
      summary: 'List answers to a query',
      description:
        'List the indices of all the available answers resulting from a query/retrieve operation on some DICOM modality, whose identifier is provided in the URL',
    })
    .input(
      type({
        id: type('string'),
        'expand?': type('string'),
        'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'simplify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type('unknown').describe(
        'JSON array containing the indices of the answers, or detailed information about the reported answers (if `expand` argument is provided)',
      ),
    ),
  getQueriesIdAnswersIndex: oc
    .route({
      method: 'GET',
      path: '/queries/{id}/answers/{index}',
      tags: ['Networking'],
      summary: 'List operations on an answer',
      description:
        'List the available operations on an answer associated with the query/retrieve operation whose identifier is provided in the URL',
    })
    .input(type({ id: type('string'), index: type('string') }))
    .output(type('unknown').describe('JSON array containing the list of operations')),
  getQueriesIdAnswersIndexContent: oc
    .route({
      method: 'GET',
      path: '/queries/{id}/answers/{index}/content',
      tags: ['Networking'],
      summary: 'Get one answer',
      description:
        'Get the content (DICOM tags) of one answer associated with the query/retrieve operation whose identifier is provided in the URL',
    })
    .input(
      type({
        id: type('string'),
        index: type('string'),
        'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'simplify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type('unknown').describe('JSON object containing the DICOM tags of the answer')),
  postQueriesIdAnswersIndexQueryInstances: oc
    .route({
      method: 'POST',
      path: '/queries/{id}/answers/{index}/query-instances',
      tags: ['Networking'],
      summary: 'Query the child instances of an answer',
      description:
        'Issue a second DICOM C-FIND operation, in order to query the child instances associated with one answer to some query/retrieve operation whose identifiers are provided in the URL',
    })
    .input(
      type({
        id: type('string'),
        index: type('string'),
        'Query?': type({}).describe(
          'Associative array containing the filter on the values of the DICOM tags',
        ),
        'Timeout?': type('number').describe(
          'Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)',
        ),
      }),
    )
    .output(
      type({
        'ID?': type({}).describe('Identifier of the query, to be used with `/queries/{id}`'),
        'Path?': type({}).describe('Root path to the query in the REST API'),
      }).describe(''),
    ),
  postQueriesIdAnswersIndexQuerySeries: oc
    .route({
      method: 'POST',
      path: '/queries/{id}/answers/{index}/query-series',
      tags: ['Networking'],
      summary: 'Query the child series of an answer',
      description:
        'Issue a second DICOM C-FIND operation, in order to query the child series associated with one answer to some query/retrieve operation whose identifiers are provided in the URL',
    })
    .input(
      type({
        id: type('string'),
        index: type('string'),
        'Query?': type({}).describe(
          'Associative array containing the filter on the values of the DICOM tags',
        ),
        'Timeout?': type('number').describe(
          'Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)',
        ),
      }),
    )
    .output(
      type({
        'ID?': type({}).describe('Identifier of the query, to be used with `/queries/{id}`'),
        'Path?': type({}).describe('Root path to the query in the REST API'),
      }).describe(''),
    ),
  postQueriesIdAnswersIndexQueryStudies: oc
    .route({
      method: 'POST',
      path: '/queries/{id}/answers/{index}/query-studies',
      tags: ['Networking'],
      summary: 'Query the child studies of an answer',
      description:
        'Issue a second DICOM C-FIND operation, in order to query the child studies associated with one answer to some query/retrieve operation whose identifiers are provided in the URL',
    })
    .input(
      type({
        id: type('string'),
        index: type('string'),
        'Query?': type({}).describe(
          'Associative array containing the filter on the values of the DICOM tags',
        ),
        'Timeout?': type('number').describe(
          'Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)',
        ),
      }),
    )
    .output(
      type({
        'ID?': type({}).describe('Identifier of the query, to be used with `/queries/{id}`'),
        'Path?': type({}).describe('Root path to the query in the REST API'),
      }).describe(''),
    ),
  postQueriesIdAnswersIndexRetrieve: oc
    .route({
      method: 'POST',
      path: '/queries/{id}/answers/{index}/retrieve',
      tags: ['Networking'],
      summary: 'Retrieve one answer',
      description:
        'Start a C-MOVE SCU command as a job, in order to retrieve one answer associated with the query/retrieve operation whose identifiers are provided in the URL: https://book.orthanc-server.com/users/rest.html#performing-retrieve-c-move',
    })
    .input(
      type({
        id: type('string'),
        index: type('string'),
        'Asynchronous?': type('boolean').describe(
          'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
        ),
        'Full?': type('boolean').describe(
          'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
        ),
        'Permissive?': type('boolean').describe(
          'If `true`, ignore errors during the individual steps of the job.',
        ),
        'Priority?': type('number').describe(
          'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
        ),
        'Simplify?': type('boolean').describe(
          'If set to `true`, report the DICOM tags in human-readable format (using the symbolic name of the tags)',
        ),
        'Synchronous?': type('boolean').describe(
          'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
        ),
        'TargetAet?': type('string').describe(
          'AET of the target modality. By default, the AET of Orthanc is used, as defined in the `DicomAet` configuration option.',
        ),
        'Timeout?': type('number').describe('Timeout for the C-MOVE command, in seconds'),
      }),
    )
    .output(
      type({
        'ID?': type('string').describe('In asynchronous mode, identifier of the job'),
        'Path?': type('string').describe(
          'In asynchronous mode, path to access the job in the REST API',
        ),
      }).describe(''),
    ),
  getQueriesIdLevel: oc
    .route({
      method: 'GET',
      path: '/queries/{id}/level',
      tags: ['Networking'],
      summary: 'Get level of original query',
      description:
        'Get the query level (value of the `QueryRetrieveLevel` tag) of the query/retrieve operation whose identifier is provided in the URL',
    })
    .input(type({ id: type('string') })),
  getQueriesIdModality: oc
    .route({
      method: 'GET',
      path: '/queries/{id}/modality',
      tags: ['Networking'],
      summary: 'Get modality of original query',
      description:
        'Get the identifier of the DICOM modality that was targeted by the query/retrieve operation whose identifier is provided in the URL',
    })
    .input(type({ id: type('string') })),
  getQueriesIdQuery: oc
    .route({
      method: 'GET',
      path: '/queries/{id}/query',
      tags: ['Networking'],
      summary: 'Get original query arguments',
      description:
        'Get the original DICOM filter associated with the query/retrieve operation whose identifier is provided in the URL',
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
    .output(type('unknown').describe('Content of the original query')),
  postQueriesIdRetrieve: oc
    .route({
      method: 'POST',
      path: '/queries/{id}/retrieve',
      tags: ['Networking'],
      summary: 'Retrieve all answers',
      description:
        'Start a C-MOVE SCU command as a job, in order to retrieve all the answers associated with the query/retrieve operation whose identifier is provided in the URL: https://book.orthanc-server.com/users/rest.html#performing-retrieve-c-move',
    })
    .input(
      type({
        id: type('string'),
        'Asynchronous?': type('boolean').describe(
          'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
        ),
        'Full?': type('boolean').describe(
          'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
        ),
        'Permissive?': type('boolean').describe(
          'If `true`, ignore errors during the individual steps of the job.',
        ),
        'Priority?': type('number').describe(
          'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
        ),
        'Simplify?': type('boolean').describe(
          'If set to `true`, report the DICOM tags in human-readable format (using the symbolic name of the tags)',
        ),
        'Synchronous?': type('boolean').describe(
          'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
        ),
        'TargetAet?': type('string').describe(
          'AET of the target modality. By default, the AET of Orthanc is used, as defined in the `DicomAet` configuration option.',
        ),
        'Timeout?': type('number').describe('Timeout for the C-MOVE command, in seconds'),
      }),
    )
    .output(
      type({
        'ID?': type('string').describe('In asynchronous mode, identifier of the job'),
        'Path?': type('string').describe(
          'In asynchronous mode, path to access the job in the REST API',
        ),
      }).describe(''),
    ),
  getSeries: oc
    .route({
      method: 'GET',
      path: '/series',
      tags: ['Series'],
      summary: 'List the available series',
      description: 'List the Orthanc identifiers of all the available DICOM series',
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
        'JSON array containing either the Orthanc identifiers, or detailed information about the reported series (if `expand` argument is provided)',
      ),
    ),
  getSeriesId: oc
    .route({
      method: 'GET',
      path: '/series/{id}',
      tags: ['Series'],
      summary: 'Get information about some series',
      description:
        'Get detailed information about the DICOM series whose Orthanc identifier is provided in the URL',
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
    .output(type('unknown').describe('Information about the DICOM series')),
  deleteSeriesId: oc
    .route({
      method: 'DELETE',
      path: '/series/{id}',
      tags: ['Series'],
      summary: 'Delete some series',
      description: 'Delete the DICOM series whose Orthanc identifier is provided in the URL',
    })
    .input(type({ id: type('string') })),
  postSeriesIdAnonymize: oc
    .route({
      method: 'POST',
      path: '/series/{id}/anonymize',
      tags: ['Series'],
      summary: 'Anonymize series',
      description:
        'Start a job that will anonymize all the DICOM instances within the series whose identifier is provided in the URL. The modified DICOM instances will be stored into a brand new series, whose Orthanc identifiers will be returned by the job. https://book.orthanc-server.com/users/anonymization.html#anonymization-of-patients-studies-or-series',
    })
    .input(
      type({
        id: type('string'),
        'Asynchronous?': type('boolean').describe(
          'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
        ),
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
        'Permissive?': type('boolean').describe(
          'If `true`, ignore errors during the individual steps of the job.',
        ),
        'Priority?': type('number').describe(
          'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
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
        'Synchronous?': type('boolean').describe(
          'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
        ),
        'Transcode?': type('string').describe(
          'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
        ),
      }),
    )
    .output(
      type({
        'ID?': type('string').describe('In asynchronous mode, identifier of the job'),
        'Path?': type('string').describe(
          'In asynchronous mode, path to access the job in the REST API',
        ),
      }).describe(''),
    ),
  getSeriesIdArchive: oc
    .route({
      method: 'GET',
      path: '/series/{id}/archive',
      tags: ['Series'],
      summary: 'Create ZIP archive',
      description:
        'Synchronously create a ZIP archive containing the DICOM series whose Orthanc identifier is provided in the URL. This flavor is synchronous, which might *not* be desirable to archive large amount of data, as it might lead to network timeouts. Prefer the asynchronous version using `POST` method.',
    })
    .input(type({ id: type('string'), 'filename?': type('string'), 'transcode?': type('string') })),
  postSeriesIdArchive: oc
    .route({
      method: 'POST',
      path: '/series/{id}/archive',
      tags: ['Series'],
      summary: 'Create ZIP archive',
      description:
        'Create a ZIP archive containing the DICOM series whose Orthanc identifier is provided in the URL',
    })
    .input(
      type({
        id: type('string'),
        'Asynchronous?': type('boolean').describe(
          'If `true`, create the archive in asynchronous mode, which means that a job is submitted to create the archive in background.',
        ),
        'Priority?': type('number').describe(
          'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
        ),
        'Synchronous?': type('boolean').describe(
          'If `true`, create the archive in synchronous mode, which means that the HTTP answer will directly contain the ZIP file. This is the default, easy behavior. However, if global configuration option "SynchronousZipStream" is set to "false", asynchronous transfers should be preferred for large amount of data, as the creation of the temporary file might lead to network timeouts.',
        ),
        'Transcode?': type('string').describe(
          'If present, the DICOM files in the archive will be transcoded to the provided transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
        ),
      }),
    )
    .output(
      type({
        'ID?': type('string').describe('Identifier of the job'),
        'Path?': type('string').describe('Path to access the job in the REST API'),
      }).describe(
        'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
      ),
    ),
  getSeriesIdAttachments: oc
    .route({
      method: 'GET',
      path: '/series/{id}/attachments',
      tags: ['Series'],
      summary: 'List attachments',
      description: 'Get the list of attachments that are associated with the given series',
    })
    .input(type({ id: type('string'), 'full?': type('string') }))
    .output(type('unknown').describe('JSON array containing the names of the attachments')),
  getSeriesIdAttachmentsName: oc
    .route({
      method: 'GET',
      path: '/series/{id}/attachments/{name}',
      tags: ['Other'],
      summary: 'List operations on attachments',
      description:
        'Get the list of the operations that are available for attachments associated with the given series',
    })
    .input(type({ id: type('string'), name: type('string') }))
    .output(type('unknown').describe('List of the available operations')),
  putSeriesIdAttachmentsName: oc
    .route({
      method: 'PUT',
      path: '/series/{id}/attachments/{name}',
      tags: ['Series'],
      summary: 'Set attachment',
      description:
        'Attach a file to the given DICOM series. This call will fail if trying to modify a system attachment (i.e. whose index is < 1024).',
    })
    .input(type({ id: type('string'), name: type('string') }))
    .output(type('unknown').describe('Empty JSON object in the case of a success')),
  deleteSeriesIdAttachmentsName: oc
    .route({
      method: 'DELETE',
      path: '/series/{id}/attachments/{name}',
      tags: ['Series'],
      summary: 'Delete attachment',
      description:
        'Delete an attachment associated with the given DICOM series. This call will fail if trying to delete a system attachment (i.e. whose index is < 1024).',
    })
    .input(type({ id: type('string'), name: type('string') })),
  postSeriesIdAttachmentsNameCompress: oc
    .route({
      method: 'POST',
      path: '/series/{id}/attachments/{name}/compress',
      tags: ['Series'],
      summary: 'Compress attachment',
      description: 'Change the compression scheme that is used to store an attachment.',
    })
    .input(type({ id: type('string'), name: type('string') })),
  getSeriesIdAttachmentsNameCompressedData: oc
    .route({
      method: 'GET',
      path: '/series/{id}/attachments/{name}/compressed-data',
      tags: ['Series'],
      summary: 'Get attachment (no decompression)',
      description:
        'Get the (binary) content of one attachment associated with the given series. The attachment will not be decompressed if `StorageCompression` is `true`.',
    })
    .input(type({ id: type('string'), name: type('string') })),
  getSeriesIdAttachmentsNameCompressedMd5: oc
    .route({
      method: 'GET',
      path: '/series/{id}/attachments/{name}/compressed-md5',
      tags: ['Series'],
      summary: 'Get MD5 of attachment on disk',
      description:
        'Get the MD5 hash of one attachment associated with the given series, as stored on the disk. This is different from `.../md5` iff `EnableStorage` is `true`.',
    })
    .input(type({ id: type('string'), name: type('string') })),
  getSeriesIdAttachmentsNameCompressedSize: oc
    .route({
      method: 'GET',
      path: '/series/{id}/attachments/{name}/compressed-size',
      tags: ['Series'],
      summary: 'Get size of attachment on disk',
      description:
        'Get the size of one attachment associated with the given series, as stored on the disk. This is different from `.../size` iff `EnableStorage` is `true`.',
    })
    .input(type({ id: type('string'), name: type('string') })),
  getSeriesIdAttachmentsNameData: oc
    .route({
      method: 'GET',
      path: '/series/{id}/attachments/{name}/data',
      tags: ['Series'],
      summary: 'Get attachment',
      description: 'Get the (binary) content of one attachment associated with the given series',
    })
    .input(type({ id: type('string'), name: type('string') })),
  getSeriesIdAttachmentsNameInfo: oc
    .route({
      method: 'GET',
      path: '/series/{id}/attachments/{name}/info',
      tags: ['Series'],
      summary: 'Get info about the attachment',
      description: 'Get all the information about the attachment associated with the given series',
    })
    .input(type({ id: type('string'), name: type('string') }))
    .output(
      type('unknown').describe('JSON object containing the information about the attachment'),
    ),
  getSeriesIdAttachmentsNameIsCompressed: oc
    .route({
      method: 'GET',
      path: '/series/{id}/attachments/{name}/is-compressed',
      tags: ['Series'],
      summary: 'Is attachment compressed?',
      description: 'Test whether the attachment has been stored as a compressed file on the disk.',
    })
    .input(type({ id: type('string'), name: type('string') })),
  getSeriesIdAttachmentsNameMd5: oc
    .route({
      method: 'GET',
      path: '/series/{id}/attachments/{name}/md5',
      tags: ['Series'],
      summary: 'Get MD5 of attachment',
      description: 'Get the MD5 hash of one attachment associated with the given series',
    })
    .input(type({ id: type('string'), name: type('string') })),
  getSeriesIdAttachmentsNameSize: oc
    .route({
      method: 'GET',
      path: '/series/{id}/attachments/{name}/size',
      tags: ['Series'],
      summary: 'Get size of attachment',
      description: 'Get the size of one attachment associated with the given series',
    })
    .input(type({ id: type('string'), name: type('string') })),
  postSeriesIdAttachmentsNameUncompress: oc
    .route({
      method: 'POST',
      path: '/series/{id}/attachments/{name}/uncompress',
      tags: ['Series'],
      summary: 'Uncompress attachment',
      description: 'Change the compression scheme that is used to store an attachment.',
    })
    .input(type({ id: type('string'), name: type('string') })),
  postSeriesIdAttachmentsNameVerifyMd5: oc
    .route({
      method: 'POST',
      path: '/series/{id}/attachments/{name}/verify-md5',
      tags: ['Series'],
      summary: 'Verify attachment',
      description: 'Verify that the attachment is not corrupted, by validating its MD5 hash',
    })
    .input(type({ id: type('string'), name: type('string') }))
    .output(type('unknown').describe('On success, a valid JSON object is returned')),
  getSeriesIdInstances: oc
    .route({
      method: 'GET',
      path: '/series/{id}/instances',
      tags: ['Series'],
      summary: 'Get child instances',
      description:
        'Get detailed information about the child instances of the DICOM series whose Orthanc identifier is provided in the URL',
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
    .output(
      type('unknown').describe('JSON array containing information about the child DICOM instances'),
    ),
  getSeriesIdInstancesTags: oc
    .route({
      method: 'GET',
      path: '/series/{id}/instances-tags',
      tags: ['Series'],
      summary: 'Get tags of instances',
      description:
        'Get the tags of all the child instances of the DICOM series whose Orthanc identifier is provided in the URL',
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
      type('unknown').describe(
        'JSON object associating the Orthanc identifiers of the instances, with the values of their DICOM tags',
      ),
    ),
  getSeriesIdMedia: oc
    .route({
      method: 'GET',
      path: '/series/{id}/media',
      tags: ['Series'],
      summary: 'Create DICOMDIR media',
      description:
        'Synchronously create a DICOMDIR media containing the DICOM series whose Orthanc identifier is provided in the URL. This flavor is synchronous, which might *not* be desirable to archive large amount of data, as it might lead to network timeouts. Prefer the asynchronous version using `POST` method.',
    })
    .input(
      type({
        id: type('string'),
        'extended?': type('string'),
        'filename?': type('string'),
        'transcode?': type('string'),
      }),
    ),
  postSeriesIdMedia: oc
    .route({
      method: 'POST',
      path: '/series/{id}/media',
      tags: ['Series'],
      summary: 'Create DICOMDIR media',
      description:
        'Create a DICOMDIR media containing the DICOM series whose Orthanc identifier is provided in the URL',
    })
    .input(
      type({
        id: type('string'),
        'Asynchronous?': type('boolean').describe(
          'If `true`, create the archive in asynchronous mode, which means that a job is submitted to create the archive in background.',
        ),
        'Extended?': type('boolean').describe(
          'If `true`, will include additional tags such as `SeriesDescription`, leading to a so-called *extended DICOMDIR*. Default value is `false`.',
        ),
        'Priority?': type('number').describe(
          'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
        ),
        'Synchronous?': type('boolean').describe(
          'If `true`, create the archive in synchronous mode, which means that the HTTP answer will directly contain the ZIP file. This is the default, easy behavior. However, if global configuration option "SynchronousZipStream" is set to "false", asynchronous transfers should be preferred for large amount of data, as the creation of the temporary file might lead to network timeouts.',
        ),
        'Transcode?': type('string').describe(
          'If present, the DICOM files in the archive will be transcoded to the provided transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
        ),
      }),
    )
    .output(
      type({
        'ID?': type('string').describe('Identifier of the job'),
        'Path?': type('string').describe('Path to access the job in the REST API'),
      }).describe(
        'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
      ),
    ),
  getSeriesIdMetadata: oc
    .route({
      method: 'GET',
      path: '/series/{id}/metadata',
      tags: ['Series'],
      summary: 'List metadata',
      description: 'Get the list of metadata that are associated with the given series',
    })
    .input(type({ id: type('string'), 'expand?': type('string') }))
    .output(
      type('unknown').describe(
        'JSON array containing the names of the available metadata, or JSON associative array mapping metadata to their values (if `expand` argument is provided)',
      ),
    ),
  getSeriesIdMetadataName: oc
    .route({
      method: 'GET',
      path: '/series/{id}/metadata/{name}',
      tags: ['Series'],
      summary: 'Get metadata',
      description: 'Get the value of a metadata that is associated with the given series',
    })
    .input(type({ id: type('string'), name: type('string') })),
  putSeriesIdMetadataName: oc
    .route({
      method: 'PUT',
      path: '/series/{id}/metadata/{name}',
      tags: ['Series'],
      summary: 'Set metadata',
      description:
        'Set the value of some metadata in the given DICOM series. This call will fail if trying to modify a system metadata (i.e. whose index is < 1024).',
    })
    .input(type({ id: type('string'), name: type('string') })),
  deleteSeriesIdMetadataName: oc
    .route({
      method: 'DELETE',
      path: '/series/{id}/metadata/{name}',
      tags: ['Series'],
      summary: 'Delete metadata',
      description:
        'Delete some metadata associated with the given DICOM series. This call will fail if trying to delete a system metadata (i.e. whose index is < 1024).',
    })
    .input(type({ id: type('string'), name: type('string') })),
  postSeriesIdModify: oc
    .route({
      method: 'POST',
      path: '/series/{id}/modify',
      tags: ['Series'],
      summary: 'Modify series',
      description:
        'Start a job that will modify all the DICOM instances within the series whose identifier is provided in the URL. The modified DICOM instances will be stored into a brand new series, whose Orthanc identifiers will be returned by the job. https://book.orthanc-server.com/users/anonymization.html#modification-of-studies-or-series',
    })
    .input(
      type({
        id: type('string'),
        'Asynchronous?': type('boolean').describe(
          'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
        ),
        'Force?': type('boolean').describe(
          'Allow the modification of tags related to DICOM identifiers, at the risk of breaking the DICOM model of the real world',
        ),
        'Keep?': type('string[]').describe(
          'Keep the original value of the specified tags, to be chosen among the `StudyInstanceUID`, `SeriesInstanceUID` and `SOPInstanceUID` tags. Avoid this feature as much as possible, as this breaks the DICOM model of the real world.',
        ),
        'KeepSource?': type('boolean').describe(
          'If set to `false`, instructs Orthanc to the remove original resources. By default, the original resources are kept in Orthanc.',
        ),
        'Permissive?': type('boolean').describe(
          'If `true`, ignore errors during the individual steps of the job.',
        ),
        'Priority?': type('number').describe(
          'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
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
        'Synchronous?': type('boolean').describe(
          'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
        ),
        'Transcode?': type('string').describe(
          'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
        ),
      }),
    )
    .output(
      type({
        'ID?': type('string').describe('In asynchronous mode, identifier of the job'),
        'Path?': type('string').describe(
          'In asynchronous mode, path to access the job in the REST API',
        ),
      }).describe(''),
    ),
  getSeriesIdModule: oc
    .route({
      method: 'GET',
      path: '/series/{id}/module',
      tags: ['Series'],
      summary: 'Get series module',
      description:
        'Get the series module of the DICOM series whose Orthanc identifier is provided in the URL',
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
    .output(type('unknown').describe('Information about the DICOM series')),
  getSeriesIdNumpy: oc
    .route({
      method: 'GET',
      path: '/series/{id}/numpy',
      tags: ['Series'],
      summary: 'Decode series for numpy',
      description:
        'Decode the given DICOM series, for use with numpy in Python. The numpy array has 4 dimensions: (frame, height, width, color channel).',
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
    ),
  getSeriesIdOrderedSlices: oc
    .route({
      method: 'GET',
      path: '/series/{id}/ordered-slices',
      tags: ['Series'],
      summary: 'Order the slices',
      description:
        'Sort the instances and frames (slices) of the DICOM series whose Orthanc identifier is provided in the URL. This URI is essentially used by the Orthanc Web viewer and by the Osimis Web viewer.',
      deprecated: true,
    })
    .input(type({ id: type('string') }))
    .output(
      type({
        'Dicom?': type('string[]').describe('Ordered list of paths to DICOM instances'),
        'Slices?': type('string[]').describe(
          'Ordered list of paths to frames. It is recommended to use this field, as it is also valid in the case of multiframe images.',
        ),
        'SlicesShort?': type(type({}))
          .array()
          .describe('Same information as the `Slices` field, but in a compact form'),
        'Type?': type('string').describe(
          'Can be `Volume` (for 3D volumes) or `Sequence` (notably for cine images)',
        ),
      }).describe(''),
    ),
  getSeriesIdPatient: oc
    .route({
      method: 'GET',
      path: '/series/{id}/patient',
      tags: ['Series'],
      summary: 'Get parent patient',
      description:
        'Get detailed information about the parent patient of the DICOM series whose Orthanc identifier is provided in the URL',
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
    .output(type('unknown').describe('Information about the parent DICOM patient')),
  postSeriesIdReconstruct: oc
    .route({
      method: 'POST',
      path: '/series/{id}/reconstruct',
      tags: ['Series'],
      summary: 'Reconstruct tags & optionally files of series',
      description:
        'Reconstruct the main DICOM tags in DB of the series whose Orthanc identifier is provided in the URL. This is useful if child studies/series/instances have inconsistent values for higher-level tags, in order to force Orthanc to use the value from the resource of interest. Beware that this is a time-consuming operation, as all the children DICOM instances will be parsed again, and the Orthanc index will be updated accordingly.',
    })
    .input(
      type({
        id: type('string'),
        'ReconstructFiles?': type('boolean').describe(
          "Also reconstruct the files of the resources (e.g: apply IngestTranscoding, StorageCompression). 'false' by default. (New in Orthanc 1.11.0)",
        ),
      }),
    ),
  getSeriesIdSharedTags: oc
    .route({
      method: 'GET',
      path: '/series/{id}/shared-tags',
      tags: ['Series'],
      summary: 'Get shared tags',
      description:
        'Extract the DICOM tags whose value is constant across all the child instances of the DICOM series whose Orthanc identifier is provided in the URL',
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
    .output(type('unknown').describe('JSON object containing the values of the DICOM tags')),
  getSeriesIdStatistics: oc
    .route({
      method: 'GET',
      path: '/series/{id}/statistics',
      tags: ['Series'],
      summary: 'Get series statistics',
      description: 'Get statistics about the given series',
    })
    .input(type({ id: type('string') }))
    .output(
      type({
        'CountInstances?': type('number').describe('Number of child instances within this series'),
        'DicomDiskSize?': type('string').describe(
          'Size on the disk of the DICOM instances associated with the series, expressed in bytes',
        ),
        'DicomDiskSizeMB?': type('number').describe(
          'Size on the disk of the DICOM instances associated with the series, expressed in megabytes (MB)',
        ),
        'DicomUncompressedSize?': type('string').describe(
          'Size on the disk of the uncompressed DICOM instances associated with the series, expressed in bytes',
        ),
        'DicomUncompressedSizeMB?': type('number').describe(
          'Size on the disk of the uncompressed DICOM instances associated with the series, expressed in megabytes (MB)',
        ),
        'DiskSize?': type('string').describe(
          'Size of the series on the disk in bytes, expressed as a string for 64bit compatibility with JSON',
        ),
        'DiskSizeMB?': type('number').describe(
          'Size of the series on the disk, expressed in megabytes (MB)',
        ),
        'UncompressedSize?': type('string').describe(
          'Size of the series after decompression in bytes, expressed as a string for 64bit compatibility with JSON',
        ),
        'UncompressedSizeMB?': type('number').describe(
          'Size of the series after decompression, expressed in megabytes (MB). This is different from `DiskSizeMB` iff `StorageCompression` is `true`.',
        ),
      }).describe(''),
    ),
  getSeriesIdStudy: oc
    .route({
      method: 'GET',
      path: '/series/{id}/study',
      tags: ['Series'],
      summary: 'Get parent study',
      description:
        'Get detailed information about the parent study of the DICOM series whose Orthanc identifier is provided in the URL',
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
    .output(type('unknown').describe('Information about the parent DICOM study')),
  getStatistics: oc
    .route({
      method: 'GET',
      path: '/statistics',
      tags: ['System'],
      summary: 'Get database statistics',
      description: 'Get statistics related to the database of Orthanc',
    })
    .output(
      type({
        'CountInstances?': type('number').describe('Number of DICOM instances stored in Orthanc'),
        'CountPatients?': type('number').describe('Number of patients stored in Orthanc'),
        'CountSeries?': type('number').describe('Number of DICOM series stored in Orthanc'),
        'CountStudies?': type('number').describe('Number of DICOM studies stored in Orthanc'),
        'TotalDiskSize?': type('string').describe('Size of the storage area (in bytes)'),
        'TotalDiskSizeMB?': type('number').describe('Size of the storage area (in megabytes)'),
        'TotalUncompressedSize?': type('string').describe(
          'Total size of all the files once uncompressed (in bytes). This corresponds to `TotalDiskSize` if no compression is enabled, cf. `StorageCompression` configuration option',
        ),
        'TotalUncompressedSizeMB?': type('number').describe(
          'Total size of all the files once uncompressed (in megabytes)',
        ),
      }).describe(''),
    ),
  getStorageCommitmentId: oc
    .route({
      method: 'GET',
      path: '/storage-commitment/{id}',
      tags: ['Networking'],
      summary: 'Get storage commitment report',
      description:
        'Get the storage commitment report whose identifier is provided in the URL: https://book.orthanc-server.com/users/storage-commitment.html#storage-commitment-scu',
    })
    .input(type({ id: type('string') }))
    .output(
      type({
        'Failures?': type(type({}))
          .array()
          .describe(
            'List of failures that have been encountered during the storage commitment request',
          ),
        'RemoteAET?': type('string').describe('AET of the remote DICOM modality'),
        'Status?': type('string').describe(
          'Can be `Success`, `Failure`, or `Pending` (the latter means that no report has been received yet)',
        ),
        'Success?': type(type({}))
          .array()
          .describe(
            'List of DICOM instances that have been acknowledged by the remote modality, each one is reported as a JSON object containing the `SOPClassUID` and `SOPInstanceUID` DICOM tags',
          ),
      }).describe(''),
    ),
  postStorageCommitmentIdRemove: oc
    .route({
      method: 'POST',
      path: '/storage-commitment/{id}/remove',
      tags: ['Networking'],
      summary: 'Remove after storage commitment',
      description:
        'Remove out of Orthanc, the DICOM instances that have been reported to have been properly received the storage commitment report whose identifier is provided in the URL. This is only possible if the `Status` of the storage commitment report is `Success`. https://book.orthanc-server.com/users/storage-commitment.html#removing-the-instances',
    })
    .input(type({ id: type('string') })),
  getStudies: oc
    .route({
      method: 'GET',
      path: '/studies',
      tags: ['Studies'],
      summary: 'List the available studies',
      description: 'List the Orthanc identifiers of all the available DICOM studies',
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
        'JSON array containing either the Orthanc identifiers, or detailed information about the reported studies (if `expand` argument is provided)',
      ),
    ),
  getStudiesId: oc
    .route({
      method: 'GET',
      path: '/studies/{id}',
      tags: ['Studies'],
      summary: 'Get information about some study',
      description:
        'Get detailed information about the DICOM study whose Orthanc identifier is provided in the URL',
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
    .output(type('unknown').describe('Information about the DICOM study')),
  deleteStudiesId: oc
    .route({
      method: 'DELETE',
      path: '/studies/{id}',
      tags: ['Studies'],
      summary: 'Delete some study',
      description: 'Delete the DICOM study whose Orthanc identifier is provided in the URL',
    })
    .input(type({ id: type('string') })),
  postStudiesIdAnonymize: oc
    .route({
      method: 'POST',
      path: '/studies/{id}/anonymize',
      tags: ['Studies'],
      summary: 'Anonymize study',
      description:
        'Start a job that will anonymize all the DICOM instances within the study whose identifier is provided in the URL. The modified DICOM instances will be stored into a brand new study, whose Orthanc identifiers will be returned by the job. https://book.orthanc-server.com/users/anonymization.html#anonymization-of-patients-studies-or-series',
    })
    .input(
      type({
        id: type('string'),
        'Asynchronous?': type('boolean').describe(
          'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
        ),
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
        'Permissive?': type('boolean').describe(
          'If `true`, ignore errors during the individual steps of the job.',
        ),
        'Priority?': type('number').describe(
          'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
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
        'Synchronous?': type('boolean').describe(
          'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
        ),
        'Transcode?': type('string').describe(
          'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
        ),
      }),
    )
    .output(
      type({
        'ID?': type('string').describe('In asynchronous mode, identifier of the job'),
        'Path?': type('string').describe(
          'In asynchronous mode, path to access the job in the REST API',
        ),
      }).describe(''),
    ),
  getStudiesIdArchive: oc
    .route({
      method: 'GET',
      path: '/studies/{id}/archive',
      tags: ['Studies'],
      summary: 'Create ZIP archive',
      description:
        'Synchronously create a ZIP archive containing the DICOM study whose Orthanc identifier is provided in the URL. This flavor is synchronous, which might *not* be desirable to archive large amount of data, as it might lead to network timeouts. Prefer the asynchronous version using `POST` method.',
    })
    .input(type({ id: type('string'), 'filename?': type('string'), 'transcode?': type('string') })),
  postStudiesIdArchive: oc
    .route({
      method: 'POST',
      path: '/studies/{id}/archive',
      tags: ['Studies'],
      summary: 'Create ZIP archive',
      description:
        'Create a ZIP archive containing the DICOM study whose Orthanc identifier is provided in the URL',
    })
    .input(
      type({
        id: type('string'),
        'Asynchronous?': type('boolean').describe(
          'If `true`, create the archive in asynchronous mode, which means that a job is submitted to create the archive in background.',
        ),
        'Priority?': type('number').describe(
          'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
        ),
        'Synchronous?': type('boolean').describe(
          'If `true`, create the archive in synchronous mode, which means that the HTTP answer will directly contain the ZIP file. This is the default, easy behavior. However, if global configuration option "SynchronousZipStream" is set to "false", asynchronous transfers should be preferred for large amount of data, as the creation of the temporary file might lead to network timeouts.',
        ),
        'Transcode?': type('string').describe(
          'If present, the DICOM files in the archive will be transcoded to the provided transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
        ),
      }),
    )
    .output(
      type({
        'ID?': type('string').describe('Identifier of the job'),
        'Path?': type('string').describe('Path to access the job in the REST API'),
      }).describe(
        'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
      ),
    ),
  getStudiesIdAttachments: oc
    .route({
      method: 'GET',
      path: '/studies/{id}/attachments',
      tags: ['Studies'],
      summary: 'List attachments',
      description: 'Get the list of attachments that are associated with the given study',
    })
    .input(type({ id: type('string'), 'full?': type('string') }))
    .output(type('unknown').describe('JSON array containing the names of the attachments')),
  getStudiesIdAttachmentsName: oc
    .route({
      method: 'GET',
      path: '/studies/{id}/attachments/{name}',
      tags: ['Other'],
      summary: 'List operations on attachments',
      description:
        'Get the list of the operations that are available for attachments associated with the given study',
    })
    .input(type({ id: type('string'), name: type('string') }))
    .output(type('unknown').describe('List of the available operations')),
  putStudiesIdAttachmentsName: oc
    .route({
      method: 'PUT',
      path: '/studies/{id}/attachments/{name}',
      tags: ['Studies'],
      summary: 'Set attachment',
      description:
        'Attach a file to the given DICOM study. This call will fail if trying to modify a system attachment (i.e. whose index is < 1024).',
    })
    .input(type({ id: type('string'), name: type('string') }))
    .output(type('unknown').describe('Empty JSON object in the case of a success')),
  deleteStudiesIdAttachmentsName: oc
    .route({
      method: 'DELETE',
      path: '/studies/{id}/attachments/{name}',
      tags: ['Studies'],
      summary: 'Delete attachment',
      description:
        'Delete an attachment associated with the given DICOM study. This call will fail if trying to delete a system attachment (i.e. whose index is < 1024).',
    })
    .input(type({ id: type('string'), name: type('string') })),
  postStudiesIdAttachmentsNameCompress: oc
    .route({
      method: 'POST',
      path: '/studies/{id}/attachments/{name}/compress',
      tags: ['Studies'],
      summary: 'Compress attachment',
      description: 'Change the compression scheme that is used to store an attachment.',
    })
    .input(type({ id: type('string'), name: type('string') })),
  getStudiesIdAttachmentsNameCompressedData: oc
    .route({
      method: 'GET',
      path: '/studies/{id}/attachments/{name}/compressed-data',
      tags: ['Studies'],
      summary: 'Get attachment (no decompression)',
      description:
        'Get the (binary) content of one attachment associated with the given study. The attachment will not be decompressed if `StorageCompression` is `true`.',
    })
    .input(type({ id: type('string'), name: type('string') })),
  getStudiesIdAttachmentsNameCompressedMd5: oc
    .route({
      method: 'GET',
      path: '/studies/{id}/attachments/{name}/compressed-md5',
      tags: ['Studies'],
      summary: 'Get MD5 of attachment on disk',
      description:
        'Get the MD5 hash of one attachment associated with the given study, as stored on the disk. This is different from `.../md5` iff `EnableStorage` is `true`.',
    })
    .input(type({ id: type('string'), name: type('string') })),
  getStudiesIdAttachmentsNameCompressedSize: oc
    .route({
      method: 'GET',
      path: '/studies/{id}/attachments/{name}/compressed-size',
      tags: ['Studies'],
      summary: 'Get size of attachment on disk',
      description:
        'Get the size of one attachment associated with the given study, as stored on the disk. This is different from `.../size` iff `EnableStorage` is `true`.',
    })
    .input(type({ id: type('string'), name: type('string') })),
  getStudiesIdAttachmentsNameData: oc
    .route({
      method: 'GET',
      path: '/studies/{id}/attachments/{name}/data',
      tags: ['Studies'],
      summary: 'Get attachment',
      description: 'Get the (binary) content of one attachment associated with the given study',
    })
    .input(type({ id: type('string'), name: type('string') })),
  getStudiesIdAttachmentsNameInfo: oc
    .route({
      method: 'GET',
      path: '/studies/{id}/attachments/{name}/info',
      tags: ['Studies'],
      summary: 'Get info about the attachment',
      description: 'Get all the information about the attachment associated with the given study',
    })
    .input(type({ id: type('string'), name: type('string') }))
    .output(
      type('unknown').describe('JSON object containing the information about the attachment'),
    ),
  getStudiesIdAttachmentsNameIsCompressed: oc
    .route({
      method: 'GET',
      path: '/studies/{id}/attachments/{name}/is-compressed',
      tags: ['Studies'],
      summary: 'Is attachment compressed?',
      description: 'Test whether the attachment has been stored as a compressed file on the disk.',
    })
    .input(type({ id: type('string'), name: type('string') })),
  getStudiesIdAttachmentsNameMd5: oc
    .route({
      method: 'GET',
      path: '/studies/{id}/attachments/{name}/md5',
      tags: ['Studies'],
      summary: 'Get MD5 of attachment',
      description: 'Get the MD5 hash of one attachment associated with the given study',
    })
    .input(type({ id: type('string'), name: type('string') })),
  getStudiesIdAttachmentsNameSize: oc
    .route({
      method: 'GET',
      path: '/studies/{id}/attachments/{name}/size',
      tags: ['Studies'],
      summary: 'Get size of attachment',
      description: 'Get the size of one attachment associated with the given study',
    })
    .input(type({ id: type('string'), name: type('string') })),
  postStudiesIdAttachmentsNameUncompress: oc
    .route({
      method: 'POST',
      path: '/studies/{id}/attachments/{name}/uncompress',
      tags: ['Studies'],
      summary: 'Uncompress attachment',
      description: 'Change the compression scheme that is used to store an attachment.',
    })
    .input(type({ id: type('string'), name: type('string') })),
  postStudiesIdAttachmentsNameVerifyMd5: oc
    .route({
      method: 'POST',
      path: '/studies/{id}/attachments/{name}/verify-md5',
      tags: ['Studies'],
      summary: 'Verify attachment',
      description: 'Verify that the attachment is not corrupted, by validating its MD5 hash',
    })
    .input(type({ id: type('string'), name: type('string') }))
    .output(type('unknown').describe('On success, a valid JSON object is returned')),
  getStudiesIdInstances: oc
    .route({
      method: 'GET',
      path: '/studies/{id}/instances',
      tags: ['Studies'],
      summary: 'Get child instances',
      description:
        'Get detailed information about the child instances of the DICOM study whose Orthanc identifier is provided in the URL',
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
    .output(
      type('unknown').describe('JSON array containing information about the child DICOM instances'),
    ),
  getStudiesIdInstancesTags: oc
    .route({
      method: 'GET',
      path: '/studies/{id}/instances-tags',
      tags: ['Studies'],
      summary: 'Get tags of instances',
      description:
        'Get the tags of all the child instances of the DICOM study whose Orthanc identifier is provided in the URL',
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
      type('unknown').describe(
        'JSON object associating the Orthanc identifiers of the instances, with the values of their DICOM tags',
      ),
    ),
  getStudiesIdMedia: oc
    .route({
      method: 'GET',
      path: '/studies/{id}/media',
      tags: ['Studies'],
      summary: 'Create DICOMDIR media',
      description:
        'Synchronously create a DICOMDIR media containing the DICOM study whose Orthanc identifier is provided in the URL. This flavor is synchronous, which might *not* be desirable to archive large amount of data, as it might lead to network timeouts. Prefer the asynchronous version using `POST` method.',
    })
    .input(
      type({
        id: type('string'),
        'extended?': type('string'),
        'filename?': type('string'),
        'transcode?': type('string'),
      }),
    ),
  postStudiesIdMedia: oc
    .route({
      method: 'POST',
      path: '/studies/{id}/media',
      tags: ['Studies'],
      summary: 'Create DICOMDIR media',
      description:
        'Create a DICOMDIR media containing the DICOM study whose Orthanc identifier is provided in the URL',
    })
    .input(
      type({
        id: type('string'),
        'Asynchronous?': type('boolean').describe(
          'If `true`, create the archive in asynchronous mode, which means that a job is submitted to create the archive in background.',
        ),
        'Extended?': type('boolean').describe(
          'If `true`, will include additional tags such as `SeriesDescription`, leading to a so-called *extended DICOMDIR*. Default value is `false`.',
        ),
        'Priority?': type('number').describe(
          'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
        ),
        'Synchronous?': type('boolean').describe(
          'If `true`, create the archive in synchronous mode, which means that the HTTP answer will directly contain the ZIP file. This is the default, easy behavior. However, if global configuration option "SynchronousZipStream" is set to "false", asynchronous transfers should be preferred for large amount of data, as the creation of the temporary file might lead to network timeouts.',
        ),
        'Transcode?': type('string').describe(
          'If present, the DICOM files in the archive will be transcoded to the provided transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
        ),
      }),
    )
    .output(
      type({
        'ID?': type('string').describe('Identifier of the job'),
        'Path?': type('string').describe('Path to access the job in the REST API'),
      }).describe(
        'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
      ),
    ),
  postStudiesIdMerge: oc
    .route({
      method: 'POST',
      path: '/studies/{id}/merge',
      tags: ['Studies'],
      summary: 'Merge study',
      description:
        'Start a new job so as to move some DICOM resources into the DICOM study whose Orthanc identifier is provided in the URL: https://book.orthanc-server.com/users/anonymization.html#merging',
    })
    .input(
      type({
        id: type('string'),
        'Asynchronous?': type('boolean').describe(
          'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
        ),
        'KeepSource?': type('boolean').describe(
          'If set to `true`, instructs Orthanc to keep a copy of the original resources in their source study. By default, the original resources are deleted from Orthanc.',
        ),
        'Permissive?': type('boolean').describe(
          'If `true`, ignore errors during the individual steps of the job.',
        ),
        'Priority?': type('number').describe(
          'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
        ),
        'Resources?': type('string[]').describe(
          'The list of DICOM resources (studies, series, and/or instances) to be merged into the study of interest (mandatory option)',
        ),
        'Synchronous?': type('boolean').describe(
          'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
        ),
      }),
    )
    .output(
      type({
        'ID?': type('string').describe('In asynchronous mode, identifier of the job'),
        'Path?': type('string').describe(
          'In asynchronous mode, path to access the job in the REST API',
        ),
      }).describe(''),
    ),
  getStudiesIdMetadata: oc
    .route({
      method: 'GET',
      path: '/studies/{id}/metadata',
      tags: ['Studies'],
      summary: 'List metadata',
      description: 'Get the list of metadata that are associated with the given study',
    })
    .input(type({ id: type('string'), 'expand?': type('string') }))
    .output(
      type('unknown').describe(
        'JSON array containing the names of the available metadata, or JSON associative array mapping metadata to their values (if `expand` argument is provided)',
      ),
    ),
  getStudiesIdMetadataName: oc
    .route({
      method: 'GET',
      path: '/studies/{id}/metadata/{name}',
      tags: ['Studies'],
      summary: 'Get metadata',
      description: 'Get the value of a metadata that is associated with the given study',
    })
    .input(type({ id: type('string'), name: type('string') })),
  putStudiesIdMetadataName: oc
    .route({
      method: 'PUT',
      path: '/studies/{id}/metadata/{name}',
      tags: ['Studies'],
      summary: 'Set metadata',
      description:
        'Set the value of some metadata in the given DICOM study. This call will fail if trying to modify a system metadata (i.e. whose index is < 1024).',
    })
    .input(type({ id: type('string'), name: type('string') })),
  deleteStudiesIdMetadataName: oc
    .route({
      method: 'DELETE',
      path: '/studies/{id}/metadata/{name}',
      tags: ['Studies'],
      summary: 'Delete metadata',
      description:
        'Delete some metadata associated with the given DICOM study. This call will fail if trying to delete a system metadata (i.e. whose index is < 1024).',
    })
    .input(type({ id: type('string'), name: type('string') })),
  postStudiesIdModify: oc
    .route({
      method: 'POST',
      path: '/studies/{id}/modify',
      tags: ['Studies'],
      summary: 'Modify study',
      description:
        'Start a job that will modify all the DICOM instances within the study whose identifier is provided in the URL. The modified DICOM instances will be stored into a brand new study, whose Orthanc identifiers will be returned by the job. https://book.orthanc-server.com/users/anonymization.html#modification-of-studies-or-series',
    })
    .input(
      type({
        id: type('string'),
        'Asynchronous?': type('boolean').describe(
          'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
        ),
        'Force?': type('boolean').describe(
          'Allow the modification of tags related to DICOM identifiers, at the risk of breaking the DICOM model of the real world',
        ),
        'Keep?': type('string[]').describe(
          'Keep the original value of the specified tags, to be chosen among the `StudyInstanceUID`, `SeriesInstanceUID` and `SOPInstanceUID` tags. Avoid this feature as much as possible, as this breaks the DICOM model of the real world.',
        ),
        'KeepSource?': type('boolean').describe(
          'If set to `false`, instructs Orthanc to the remove original resources. By default, the original resources are kept in Orthanc.',
        ),
        'Permissive?': type('boolean').describe(
          'If `true`, ignore errors during the individual steps of the job.',
        ),
        'Priority?': type('number').describe(
          'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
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
        'Synchronous?': type('boolean').describe(
          'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
        ),
        'Transcode?': type('string').describe(
          'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
        ),
      }),
    )
    .output(
      type({
        'ID?': type('string').describe('In asynchronous mode, identifier of the job'),
        'Path?': type('string').describe(
          'In asynchronous mode, path to access the job in the REST API',
        ),
      }).describe(''),
    ),
  getStudiesIdModule: oc
    .route({
      method: 'GET',
      path: '/studies/{id}/module',
      tags: ['Studies'],
      summary: 'Get study module',
      description:
        'Get the study module of the DICOM study whose Orthanc identifier is provided in the URL',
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
    .output(type('unknown').describe('Information about the DICOM study')),
  getStudiesIdModulePatient: oc
    .route({
      method: 'GET',
      path: '/studies/{id}/module-patient',
      tags: ['Studies'],
      summary: 'Get patient module of study',
      description:
        'Get the patient module of the DICOM study whose Orthanc identifier is provided in the URL',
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
    .output(type('unknown').describe('Information about the DICOM study')),
  getStudiesIdPatient: oc
    .route({
      method: 'GET',
      path: '/studies/{id}/patient',
      tags: ['Studies'],
      summary: 'Get parent patient',
      description:
        'Get detailed information about the parent patient of the DICOM study whose Orthanc identifier is provided in the URL',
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
    .output(type('unknown').describe('Information about the parent DICOM patient')),
  postStudiesIdReconstruct: oc
    .route({
      method: 'POST',
      path: '/studies/{id}/reconstruct',
      tags: ['Studies'],
      summary: 'Reconstruct tags & optionally files of study',
      description:
        'Reconstruct the main DICOM tags in DB of the study whose Orthanc identifier is provided in the URL. This is useful if child studies/series/instances have inconsistent values for higher-level tags, in order to force Orthanc to use the value from the resource of interest. Beware that this is a time-consuming operation, as all the children DICOM instances will be parsed again, and the Orthanc index will be updated accordingly.',
    })
    .input(
      type({
        id: type('string'),
        'ReconstructFiles?': type('boolean').describe(
          "Also reconstruct the files of the resources (e.g: apply IngestTranscoding, StorageCompression). 'false' by default. (New in Orthanc 1.11.0)",
        ),
      }),
    ),
  getStudiesIdSeries: oc
    .route({
      method: 'GET',
      path: '/studies/{id}/series',
      tags: ['Studies'],
      summary: 'Get child series',
      description:
        'Get detailed information about the child series of the DICOM study whose Orthanc identifier is provided in the URL',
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
    .output(
      type('unknown').describe('JSON array containing information about the child DICOM series'),
    ),
  getStudiesIdSharedTags: oc
    .route({
      method: 'GET',
      path: '/studies/{id}/shared-tags',
      tags: ['Studies'],
      summary: 'Get shared tags',
      description:
        'Extract the DICOM tags whose value is constant across all the child instances of the DICOM study whose Orthanc identifier is provided in the URL',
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
    .output(type('unknown').describe('JSON object containing the values of the DICOM tags')),
  postStudiesIdSplit: oc
    .route({
      method: 'POST',
      path: '/studies/{id}/split',
      tags: ['Studies'],
      summary: 'Split study',
      description:
        'Start a new job so as to split the DICOM study whose Orthanc identifier is provided in the URL, by taking some of its children series or instances out of it and putting them into a brand new study (this new study is created by setting the `StudyInstanceUID` tag to a random identifier): https://book.orthanc-server.com/users/anonymization.html#splitting',
    })
    .input(
      type({
        id: type('string'),
        'Asynchronous?': type('boolean').describe(
          'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
        ),
        'Instances?': type('string[]').describe(
          'The list of instances to be separated from the parent study. These instances must all be children of the same source study, that is specified in the URI.',
        ),
        'KeepSource?': type('boolean').describe(
          'If set to `true`, instructs Orthanc to keep a copy of the original series/instances in the source study. By default, the original series/instances are deleted from Orthanc.',
        ),
        'Permissive?': type('boolean').describe(
          'If `true`, ignore errors during the individual steps of the job.',
        ),
        'Priority?': type('number').describe(
          'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
        ),
        'Remove?': type('string[]').describe(
          'List of tags that must be removed in the new study (from the same modules as in the `Replace` option)',
        ),
        'Replace?': type({}).describe(
          'Associative array to change the value of some DICOM tags in the new study. These tags must be part of the "Patient Module Attributes" or the "General Study Module Attributes", as specified by the DICOM 2011 standard in Tables C.7-1 and C.7-3.',
        ),
        'Series?': type('string[]').describe(
          'The list of series to be separated from the parent study. These series must all be children of the same source study, that is specified in the URI.',
        ),
        'Synchronous?': type('boolean').describe(
          'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
        ),
      }),
    )
    .output(
      type({
        'ID?': type('string').describe('In asynchronous mode, identifier of the job'),
        'Path?': type('string').describe(
          'In asynchronous mode, path to access the job in the REST API',
        ),
      }).describe(''),
    ),
  getStudiesIdStatistics: oc
    .route({
      method: 'GET',
      path: '/studies/{id}/statistics',
      tags: ['Studies'],
      summary: 'Get study statistics',
      description: 'Get statistics about the given study',
    })
    .input(type({ id: type('string') }))
    .output(
      type({
        'CountInstances?': type('number').describe('Number of child instances within this study'),
        'CountSeries?': type('number').describe('Number of child series within this study'),
        'DicomDiskSize?': type('string').describe(
          'Size on the disk of the DICOM instances associated with the study, expressed in bytes',
        ),
        'DicomDiskSizeMB?': type('number').describe(
          'Size on the disk of the DICOM instances associated with the study, expressed in megabytes (MB)',
        ),
        'DicomUncompressedSize?': type('string').describe(
          'Size on the disk of the uncompressed DICOM instances associated with the study, expressed in bytes',
        ),
        'DicomUncompressedSizeMB?': type('number').describe(
          'Size on the disk of the uncompressed DICOM instances associated with the study, expressed in megabytes (MB)',
        ),
        'DiskSize?': type('string').describe(
          'Size of the study on the disk in bytes, expressed as a string for 64bit compatibility with JSON',
        ),
        'DiskSizeMB?': type('number').describe(
          'Size of the study on the disk, expressed in megabytes (MB)',
        ),
        'UncompressedSize?': type('string').describe(
          'Size of the study after decompression in bytes, expressed as a string for 64bit compatibility with JSON',
        ),
        'UncompressedSizeMB?': type('number').describe(
          'Size of the study after decompression, expressed in megabytes (MB). This is different from `DiskSizeMB` iff `StorageCompression` is `true`.',
        ),
      }).describe(''),
    ),
  getSystem: oc
    .route({
      method: 'GET',
      path: '/system',
      tags: ['System'],
      summary: 'Get system information',
      description: 'Get system information about Orthanc',
    })
    .output(
      type({
        'ApiVersion?': type('number').describe('Version of the REST API'),
        'CheckRevisions?': type('boolean').describe(
          'Whether Orthanc handle revisions of metadata and attachments to deal with multiple writers (new in Orthanc 1.9.2)',
        ),
        'DatabaseBackendPlugin?': type('string').describe(
          'Information about the installed database index plugin (`null` if no such plugin is installed)',
        ),
        'DatabaseServerIdentifier?': type('string').describe(
          'ID of the server in the database (when running multiple Orthanc on the same DB)',
        ),
        'DatabaseVersion?': type('number').describe(
          'Version of the database: https://book.orthanc-server.com/developers/db-versioning.html',
        ),
        'DicomAet?': type('string').describe('The DICOM AET of Orthanc'),
        'DicomPort?': type('number').describe('The port to the DICOM server of Orthanc'),
        'HttpPort?': type('number').describe('The port to the HTTP server of Orthanc'),
        'IngestTranscoding?': type('string').describe(
          'Whether instances are transcoded when ingested into Orthanc (`` if no transcoding is performed) (new in Orthanc 1.11.0)',
        ),
        'IsHttpServerSecure?': type('boolean').describe(
          'Whether the REST API is properly secured (assuming no reverse proxy is in use): https://book.orthanc-server.com/faq/security.html#securing-the-http-server',
        ),
        'MainDicomTags?': type({}).describe(
          'The list of MainDicomTags saved in DB for each resource level (new in Orthanc 1.11.0)',
        ),
        'MaximumStorageMode?': type('string').describe(
          'The configured MaximumStorageMode (new in Orthanc 1.11.3)',
        ),
        'MaximumStorageSize?': type('number').describe(
          'The configured MaximumStorageSize in MB (new in Orthanc 1.11.3)',
        ),
        'Name?': type('string').describe(
          'The name of the Orthanc server, cf. the `Name` configuration option',
        ),
        'OverwriteInstances?': type('boolean').describe(
          'Whether instances are overwritten when re-ingested (new in Orthanc 1.11.0)',
        ),
        'PluginsEnabled?': type('boolean').describe(
          'Whether Orthanc was built with support for plugins',
        ),
        'StorageAreaPlugin?': type('string').describe(
          'Information about the installed storage area plugin (`null` if no such plugin is installed)',
        ),
        'StorageCompression?': type('boolean').describe(
          'Whether storage compression is enabled (new in Orthanc 1.11.0)',
        ),
        'Version?': type('string').describe('Version of Orthanc'),
      }).describe(''),
    ),
  getTools: oc
    .route({
      method: 'GET',
      path: '/tools',
      tags: ['Other'],
      summary: 'List operations',
      description: 'List the available operations under URI `/tools/`',
    })
    .output(type('unknown').describe('List of the available operations')),
  getToolsAcceptedTransferSyntaxes: oc
    .route({
      method: 'GET',
      path: '/tools/accepted-transfer-syntaxes',
      tags: ['System'],
      summary: 'Get accepted transfer syntaxes',
      description:
        'Get the list of UIDs of the DICOM transfer syntaxes that are accepted by Orthanc C-STORE SCP. This corresponds to the configuration options `AcceptedTransferSyntaxes` and `XXXTransferSyntaxAccepted`.',
    })
    .output(type('unknown').describe('JSON array containing the transfer syntax UIDs')),
  putToolsAcceptedTransferSyntaxes: oc
    .route({
      method: 'PUT',
      path: '/tools/accepted-transfer-syntaxes',
      tags: ['System'],
      summary: 'Set accepted transfer syntaxes',
      description: 'Set the DICOM transfer syntaxes that accepted by Orthanc C-STORE SCP',
    })
    .input(
      type('unknown').describe(
        'JSON array containing a list of transfer syntax UIDs to be accepted. Wildcards `?` and `*` are accepted.',
      ),
    )
    .output(
      type('unknown').describe('JSON array containing the now-accepted transfer syntax UIDs'),
    ),
  postToolsBulkAnonymize: oc
    .route({
      method: 'POST',
      path: '/tools/bulk-anonymize',
      tags: ['System'],
      summary: 'Anonymize a set of resources',
      description:
        'Start a job that will anonymize all the DICOM patients, studies, series or instances whose identifiers are provided in the `Resources` field.',
    })
    .input(
      type({
        'Asynchronous?': type('boolean').describe(
          'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
        ),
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
        'Permissive?': type('boolean').describe(
          'If `true`, ignore errors during the individual steps of the job.',
        ),
        'Priority?': type('number').describe(
          'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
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
        'Resources?': type('string[]').describe(
          'List of the Orthanc identifiers of the patients/studies/series/instances of interest.',
        ),
        'Synchronous?': type('boolean').describe(
          'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
        ),
        'Transcode?': type('string').describe(
          'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
        ),
      }).describe(''),
    )
    .output(
      type({
        'ID?': type('string').describe('In asynchronous mode, identifier of the job'),
        'Path?': type('string').describe(
          'In asynchronous mode, path to access the job in the REST API',
        ),
      }).describe('The list of all the resources that have been created by this anonymization'),
    ),
  postToolsBulkContent: oc
    .route({
      method: 'POST',
      path: '/tools/bulk-content',
      tags: ['System'],
      summary: 'Describe a set of resources',
      description:
        'Get the content all the DICOM patients, studies, series or instances whose identifiers are provided in the `Resources` field, in one single call.',
    })
    .input(
      type({
        'Full?': type('boolean').describe(
          'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
        ),
        'Level?': type('string').describe(
          'This optional argument specifies the level of interest (can be `Patient`, `Study`, `Series` or `Instance`). Orthanc will loop over the items inside `Resources`, and explore upward or downward in the DICOM hierarchy in order to find the level of interest.',
        ),
        'Metadata?': type('boolean').describe(
          'If set to `true` (default value), the metadata associated with the resources will also be retrieved.',
        ),
        'Resources?': type('string[]').describe(
          'List of the Orthanc identifiers of the patients/studies/series/instances of interest.',
        ),
        'Short?': type('boolean').describe(
          'If set to `true`, report the DICOM tags in hexadecimal format',
        ),
      }).describe(''),
    ),
  postToolsBulkDelete: oc
    .route({
      method: 'POST',
      path: '/tools/bulk-delete',
      tags: ['System'],
      summary: 'Delete a set of resources',
      description:
        'Delete all the DICOM patients, studies, series or instances whose identifiers are provided in the `Resources` field.',
    })
    .input(
      type({
        'Resources?': type('string[]').describe(
          'List of the Orthanc identifiers of the patients/studies/series/instances of interest.',
        ),
      }).describe(''),
    ),
  postToolsBulkModify: oc
    .route({
      method: 'POST',
      path: '/tools/bulk-modify',
      tags: ['System'],
      summary: 'Modify a set of resources',
      description:
        'Start a job that will modify all the DICOM patients, studies, series or instances whose identifiers are provided in the `Resources` field.',
    })
    .input(
      type({
        'Asynchronous?': type('boolean').describe(
          'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
        ),
        'Force?': type('boolean').describe(
          'Allow the modification of tags related to DICOM identifiers, at the risk of breaking the DICOM model of the real world',
        ),
        'Keep?': type('string[]').describe(
          'Keep the original value of the specified tags, to be chosen among the `StudyInstanceUID`, `SeriesInstanceUID` and `SOPInstanceUID` tags. Avoid this feature as much as possible, as this breaks the DICOM model of the real world.',
        ),
        'KeepSource?': type('boolean').describe(
          'If set to `false`, instructs Orthanc to the remove original resources. By default, the original resources are kept in Orthanc.',
        ),
        'Level?': type('string').describe(
          'Level of the modification (`Patient`, `Study`, `Series` or `Instance`). If absent, the level defaults to `Instance`, but is set to `Patient` if `PatientID` is modified, to `Study` if `StudyInstanceUID` is modified, or to `Series` if `SeriesInstancesUID` is modified. (new in Orthanc 1.9.7)',
        ),
        'Permissive?': type('boolean').describe(
          'If `true`, ignore errors during the individual steps of the job.',
        ),
        'Priority?': type('number').describe(
          'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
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
        'Resources?': type('string[]').describe(
          'List of the Orthanc identifiers of the patients/studies/series/instances of interest.',
        ),
        'Synchronous?': type('boolean').describe(
          'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
        ),
        'Transcode?': type('string').describe(
          'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
        ),
      }).describe(''),
    )
    .output(
      type({
        'ID?': type('string').describe('In asynchronous mode, identifier of the job'),
        'Path?': type('string').describe(
          'In asynchronous mode, path to access the job in the REST API',
        ),
      }).describe('The list of all the resources that have been altered by this modification'),
    ),
  postToolsCreateArchive: oc
    .route({
      method: 'POST',
      path: '/tools/create-archive',
      tags: ['System'],
      summary: 'Create ZIP archive',
      description:
        'Create a ZIP archive containing the DICOM resources (patients, studies, series, or instances) whose Orthanc identifiers are provided in the body',
    })
    .input(
      type({
        'Asynchronous?': type('boolean').describe(
          'If `true`, create the archive in asynchronous mode, which means that a job is submitted to create the archive in background.',
        ),
        'Priority?': type('number').describe(
          'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
        ),
        'Resources?': type('string[]').describe('The list of Orthanc identifiers of interest.'),
        'Synchronous?': type('boolean').describe(
          'If `true`, create the archive in synchronous mode, which means that the HTTP answer will directly contain the ZIP file. This is the default, easy behavior. However, if global configuration option "SynchronousZipStream" is set to "false", asynchronous transfers should be preferred for large amount of data, as the creation of the temporary file might lead to network timeouts.',
        ),
        'Transcode?': type('string').describe(
          'If present, the DICOM files in the archive will be transcoded to the provided transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
        ),
      }).describe(''),
    )
    .output(
      type({
        'ID?': type('string').describe('Identifier of the job'),
        'Path?': type('string').describe('Path to access the job in the REST API'),
      }).describe(
        'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
      ),
    ),
  postToolsCreateDicom: oc
    .route({
      method: 'POST',
      path: '/tools/create-dicom',
      tags: ['System'],
      summary: 'Create one DICOM instance',
      description: 'Create one DICOM instance, and store it into Orthanc',
    })
    .input(
      type({
        'Content?': type('string').describe(
          'This field can be used to embed an image (pixel data) or a PDF inside the created DICOM instance. The PNG image, the JPEG image or the PDF file must be provided using their [data URI scheme encoding](https://en.wikipedia.org/wiki/Data_URI_scheme). This field can possibly contain a JSON array, in which case a DICOM series is created containing one DICOM instance for each item in the `Content` field.',
        ),
        'Force?': type('boolean').describe(
          'Avoid the consistency checks for the DICOM tags that enforce the DICOM model of the real-world. You can notably use this flag if you need to manually set the tags `StudyInstanceUID`, `SeriesInstanceUID`, or `SOPInstanceUID`. Be careful with this feature.',
        ),
        'InterpretBinaryTags?': type('boolean').describe(
          'If some value in the `Tags` associative array is formatted according to some [data URI scheme encoding](https://en.wikipedia.org/wiki/Data_URI_scheme), whether this value is decoded to a binary value or kept as such (`true` by default)',
        ),
        'Parent?': type('string').describe(
          'If present, the newly created instance will be attached to the parent DICOM resource whose Orthanc identifier is contained in this field. The DICOM tags of the parent modules in the DICOM hierarchy will be automatically copied to the newly created instance.',
        ),
        'PrivateCreator?': type('string').describe(
          'The private creator to be used for private tags in `Tags`',
        ),
        'Tags?': type({}).describe(
          'Associative array containing the tags of the new instance to be created',
        ),
      }).describe(''),
    )
    .output(
      type({
        'ID?': type('string').describe('Orthanc identifier of the newly created instance'),
        'Path?': type('string').describe('Path to access the instance in the REST API'),
      }).describe(''),
    ),
  postToolsCreateMedia: oc
    .route({
      method: 'POST',
      path: '/tools/create-media',
      tags: ['System'],
      summary: 'Create DICOMDIR media',
      description:
        'Create a DICOMDIR media containing the DICOM resources (patients, studies, series, or instances) whose Orthanc identifiers are provided in the body',
    })
    .input(
      type({
        'Asynchronous?': type('boolean').describe(
          'If `true`, create the archive in asynchronous mode, which means that a job is submitted to create the archive in background.',
        ),
        'Extended?': type('boolean').describe(
          'If `true`, will include additional tags such as `SeriesDescription`, leading to a so-called *extended DICOMDIR*. Default value is `false`.',
        ),
        'Priority?': type('number').describe(
          'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
        ),
        'Resources?': type('string[]').describe('The list of Orthanc identifiers of interest.'),
        'Synchronous?': type('boolean').describe(
          'If `true`, create the archive in synchronous mode, which means that the HTTP answer will directly contain the ZIP file. This is the default, easy behavior. However, if global configuration option "SynchronousZipStream" is set to "false", asynchronous transfers should be preferred for large amount of data, as the creation of the temporary file might lead to network timeouts.',
        ),
        'Transcode?': type('string').describe(
          'If present, the DICOM files in the archive will be transcoded to the provided transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
        ),
      }).describe(''),
    )
    .output(
      type({
        'ID?': type('string').describe('Identifier of the job'),
        'Path?': type('string').describe('Path to access the job in the REST API'),
      }).describe(
        'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
      ),
    ),
  postToolsCreateMediaExtended: oc
    .route({
      method: 'POST',
      path: '/tools/create-media-extended',
      tags: ['System'],
      summary: 'Create DICOMDIR media',
      description:
        'Create a DICOMDIR media containing the DICOM resources (patients, studies, series, or instances) whose Orthanc identifiers are provided in the body',
    })
    .input(
      type({
        'Asynchronous?': type('boolean').describe(
          'If `true`, create the archive in asynchronous mode, which means that a job is submitted to create the archive in background.',
        ),
        'Extended?': type('boolean').describe(
          'If `true`, will include additional tags such as `SeriesDescription`, leading to a so-called *extended DICOMDIR*. Default value is `true`.',
        ),
        'Priority?': type('number').describe(
          'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
        ),
        'Resources?': type('string[]').describe('The list of Orthanc identifiers of interest.'),
        'Synchronous?': type('boolean').describe(
          'If `true`, create the archive in synchronous mode, which means that the HTTP answer will directly contain the ZIP file. This is the default, easy behavior. However, if global configuration option "SynchronousZipStream" is set to "false", asynchronous transfers should be preferred for large amount of data, as the creation of the temporary file might lead to network timeouts.',
        ),
        'Transcode?': type('string').describe(
          'If present, the DICOM files in the archive will be transcoded to the provided transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
        ),
      }).describe(''),
    )
    .output(
      type({
        'ID?': type('string').describe('Identifier of the job'),
        'Path?': type('string').describe('Path to access the job in the REST API'),
      }).describe(
        'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
      ),
    ),
  getToolsDefaultEncoding: oc.route({
    method: 'GET',
    path: '/tools/default-encoding',
    tags: ['System'],
    summary: 'Get default encoding',
    description:
      'Get the default encoding that is used by Orthanc if parsing a DICOM instance without the `SpecificCharacterEncoding` tag, or during C-FIND. This corresponds to the configuration option `DefaultEncoding`.',
  }),
  putToolsDefaultEncoding: oc.route({
    method: 'PUT',
    path: '/tools/default-encoding',
    tags: ['System'],
    summary: 'Set default encoding',
    description:
      'Change the default encoding that is used by Orthanc if parsing a DICOM instance without the `SpecificCharacterEncoding` tag, or during C-FIND. This corresponds to the configuration option `DefaultEncoding`.',
  }),
  getToolsDicomConformance: oc.route({
    method: 'GET',
    path: '/tools/dicom-conformance',
    tags: ['System'],
    summary: 'Get DICOM conformance',
    description: 'Get the DICOM conformance statement of Orthanc',
  }),
  postToolsDicomEcho: oc
    .route({
      method: 'POST',
      path: '/tools/dicom-echo',
      tags: ['System'],
      summary: 'Trigger C-ECHO SCU',
      description:
        'Trigger C-ECHO SCU command against a DICOM modality described in the POST body, without having to register the modality in some `/modalities/{id}` (new in Orthanc 1.8.1)',
    })
    .input(
      type({
        'AET?': type('string').describe('AET of the remote DICOM modality'),
        'CheckFind?': type('boolean').describe(
          'Issue a dummy C-FIND command after the C-GET SCU, in order to check whether the remote modality knows about Orthanc. This field defaults to the value of the `DicomEchoChecksFind` configuration option. New in Orthanc 1.8.1.',
        ),
        'Host?': type('string').describe(
          'Host address of the remote DICOM modality (typically, an IP address)',
        ),
        'Manufacturer?': type('string').describe(
          'Manufacturer of the remote DICOM modality (check configuration option `DicomModalities` for possible values',
        ),
        'Port?': type('number').describe('TCP port of the remote DICOM modality'),
        'Timeout?': type('number').describe('Timeout for the C-ECHO command, in seconds'),
        'UseDicomTls?': type('boolean').describe(
          'Whether to use DICOM TLS in the SCU connection initiated by Orthanc (new in Orthanc 1.9.0)',
        ),
      }).describe(''),
    ),
  postToolsExecuteScript: oc.route({
    method: 'POST',
    path: '/tools/execute-script',
    tags: ['System'],
    summary: 'Execute Lua script',
    description:
      'Execute the provided Lua script by the Orthanc server. This is very insecure for Orthanc servers that are remotely accessible, cf. configuration option `ExecuteLuaEnabled`',
  }),
  postToolsFind: oc
    .route({
      method: 'POST',
      path: '/tools/find',
      tags: ['System'],
      summary: 'Look for local resources',
      description:
        'This URI can be used to perform a search on the content of the local Orthanc server, in a way that is similar to querying remote DICOM modalities using C-FIND SCU: https://book.orthanc-server.com/users/rest.html#performing-finds-within-orthanc',
    })
    .input(
      type({
        'CaseSensitive?': type('boolean').describe(
          'Enable case-sensitive search for PN value representations (defaults to configuration option `CaseSensitivePN`)',
        ),
        'Expand?': type('boolean').describe(
          'Also retrieve the content of the matching resources, not only their Orthanc identifiers',
        ),
        'Full?': type('boolean').describe(
          'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
        ),
        'Level?': type('string').describe(
          'Level of the query (`Patient`, `Study`, `Series` or `Instance`)',
        ),
        'Limit?': type('number').describe('Limit the number of reported resources'),
        'Query?': type({}).describe(
          'Associative array containing the filter on the values of the DICOM tags',
        ),
        'RequestedTags?': type('string[]').describe(
          'A list of DICOM tags to include in the response (applicable only if "Expand" is set to true).  The tags requested tags are returned in the \'RequestedTags\' field in the response.  Note that, if you are requesting tags that are not listed in the Main Dicom Tags stored in DB, building the response might be slow since Orthanc will need to access the DICOM files.  If not specified, Orthanc will return all Main Dicom Tags to keep backward compatibility with Orthanc prior to 1.11.0.',
        ),
        'Short?': type('boolean').describe(
          'If set to `true`, report the DICOM tags in hexadecimal format',
        ),
        'Since?': type('number').describe(
          'Show only the resources since the provided index (in conjunction with `Limit`)',
        ),
      }).describe(''),
    )
    .output(
      type('unknown').describe(
        'JSON array containing either the Orthanc identifiers, or detailed information about the reported resources (if `Expand` argument is `true`)',
      ),
    ),
  getToolsGenerateUid: oc
    .route({
      method: 'GET',
      path: '/tools/generate-uid',
      tags: ['System'],
      summary: 'Generate an identifier',
      description: 'Generate a random DICOM identifier',
    })
    .input(type({ level: type('string') })),
  postToolsInvalidateTags: oc.route({
    method: 'POST',
    path: '/tools/invalidate-tags',
    tags: ['System'],
    summary: 'Invalidate DICOM-as-JSON summaries',
    description:
      'Remove all the attachments of the type "DICOM-as-JSON" that are associated will all the DICOM instances stored in Orthanc. These summaries will be automatically re-created on the next access. This is notably useful after changes to the `Dictionary` configuration option. https://book.orthanc-server.com/faq/orthanc-storage.html#storage-area',
  }),
  getToolsLogLevel: oc.route({
    method: 'GET',
    path: '/tools/log-level',
    tags: ['Logs'],
    summary: 'Get main log level',
    description: 'Get the main log level of Orthanc',
  }),
  putToolsLogLevel: oc.route({
    method: 'PUT',
    path: '/tools/log-level',
    tags: ['Logs'],
    summary: 'Set main log level',
    description: 'Set the main log level of Orthanc',
  }),
  getToolsLogLevelDicom: oc.route({
    method: 'GET',
    path: '/tools/log-level-dicom',
    tags: ['Logs'],
    summary: 'Get log level for `dicom`',
    description: 'Get the log level of the log category `dicom`',
  }),
  putToolsLogLevelDicom: oc.route({
    method: 'PUT',
    path: '/tools/log-level-dicom',
    tags: ['Logs'],
    summary: 'Set log level for `dicom`',
    description: 'Set the log level of the log category `dicom`',
  }),
  getToolsLogLevelGeneric: oc.route({
    method: 'GET',
    path: '/tools/log-level-generic',
    tags: ['Logs'],
    summary: 'Get log level for `generic`',
    description: 'Get the log level of the log category `generic`',
  }),
  putToolsLogLevelGeneric: oc.route({
    method: 'PUT',
    path: '/tools/log-level-generic',
    tags: ['Logs'],
    summary: 'Set log level for `generic`',
    description: 'Set the log level of the log category `generic`',
  }),
  getToolsLogLevelHttp: oc.route({
    method: 'GET',
    path: '/tools/log-level-http',
    tags: ['Logs'],
    summary: 'Get log level for `http`',
    description: 'Get the log level of the log category `http`',
  }),
  putToolsLogLevelHttp: oc.route({
    method: 'PUT',
    path: '/tools/log-level-http',
    tags: ['Logs'],
    summary: 'Set log level for `http`',
    description: 'Set the log level of the log category `http`',
  }),
  getToolsLogLevelJobs: oc.route({
    method: 'GET',
    path: '/tools/log-level-jobs',
    tags: ['Logs'],
    summary: 'Get log level for `jobs`',
    description: 'Get the log level of the log category `jobs`',
  }),
  putToolsLogLevelJobs: oc.route({
    method: 'PUT',
    path: '/tools/log-level-jobs',
    tags: ['Logs'],
    summary: 'Set log level for `jobs`',
    description: 'Set the log level of the log category `jobs`',
  }),
  getToolsLogLevelLua: oc.route({
    method: 'GET',
    path: '/tools/log-level-lua',
    tags: ['Logs'],
    summary: 'Get log level for `lua`',
    description: 'Get the log level of the log category `lua`',
  }),
  putToolsLogLevelLua: oc.route({
    method: 'PUT',
    path: '/tools/log-level-lua',
    tags: ['Logs'],
    summary: 'Set log level for `lua`',
    description: 'Set the log level of the log category `lua`',
  }),
  getToolsLogLevelPlugins: oc.route({
    method: 'GET',
    path: '/tools/log-level-plugins',
    tags: ['Logs'],
    summary: 'Get log level for `plugins`',
    description: 'Get the log level of the log category `plugins`',
  }),
  putToolsLogLevelPlugins: oc.route({
    method: 'PUT',
    path: '/tools/log-level-plugins',
    tags: ['Logs'],
    summary: 'Set log level for `plugins`',
    description: 'Set the log level of the log category `plugins`',
  }),
  getToolsLogLevelSqlite: oc.route({
    method: 'GET',
    path: '/tools/log-level-sqlite',
    tags: ['Logs'],
    summary: 'Get log level for `sqlite`',
    description: 'Get the log level of the log category `sqlite`',
  }),
  putToolsLogLevelSqlite: oc.route({
    method: 'PUT',
    path: '/tools/log-level-sqlite',
    tags: ['Logs'],
    summary: 'Set log level for `sqlite`',
    description: 'Set the log level of the log category `sqlite`',
  }),
  postToolsLookup: oc
    .route({
      method: 'POST',
      path: '/tools/lookup',
      tags: ['System'],
      summary: 'Look for DICOM identifiers',
      description:
        'This URI can be used to convert one DICOM identifier to a list of matching Orthanc resources',
    })
    .output(
      type('unknown').describe(
        'JSON array containing a list of matching Orthanc resources, each item in the list corresponding to a JSON object with the fields `Type`, `ID` and `Path` identifying one DICOM resource that is stored by Orthanc',
      ),
    ),
  getToolsMetrics: oc.route({
    method: 'GET',
    path: '/tools/metrics',
    tags: ['System'],
    summary: 'Are metrics collected?',
    description:
      'Returns a Boolean specifying whether Prometheus metrics are collected and exposed at `/tools/metrics-prometheus`',
  }),
  putToolsMetrics: oc.route({
    method: 'PUT',
    path: '/tools/metrics',
    tags: ['System'],
    summary: 'Enable collection of metrics',
    description:
      'Enable or disable the collection and publication of metrics at `/tools/metrics-prometheus`',
  }),
  getToolsMetricsPrometheus: oc.route({
    method: 'GET',
    path: '/tools/metrics-prometheus',
    tags: ['System'],
    summary: 'Get usage metrics',
    description:
      'Get usage metrics of Orthanc in the Prometheus file format (OpenMetrics): https://book.orthanc-server.com/users/advanced-rest.html#instrumentation-with-prometheus',
  }),
  getToolsNow: oc.route({
    method: 'GET',
    path: '/tools/now',
    tags: ['System'],
    summary: 'Get UTC time',
    description: 'Get UTC time',
  }),
  getToolsNowLocal: oc.route({
    method: 'GET',
    path: '/tools/now-local',
    tags: ['System'],
    summary: 'Get local time',
    description: 'Get local time',
  }),
  postToolsReconstruct: oc
    .route({
      method: 'POST',
      path: '/tools/reconstruct',
      tags: ['System'],
      summary: 'Reconstruct all the index',
      description:
        'Reconstruct the index of all the tags of all the DICOM instances that are stored in Orthanc. This is notably useful after the deletion of resources whose children resources have inconsistent values with their sibling resources. Beware that this is a highly time-consuming operation, as all the DICOM instances will be parsed again, and as all the Orthanc index will be regenerated. If you have a large database to process, it is advised to use the Housekeeper plugin to perform this action resource by resource',
    })
    .input(
      type({
        'ReconstructFiles?': type('boolean').describe(
          "Also reconstruct the files of the resources (e.g: apply IngestTranscoding, StorageCompression). 'false' by default. (New in Orthanc 1.11.0)",
        ),
      }).describe(''),
    ),
  postToolsReset: oc.route({
    method: 'POST',
    path: '/tools/reset',
    tags: ['System'],
    summary: 'Restart Orthanc',
    description: 'Restart Orthanc',
  }),
  postToolsShutdown: oc.route({
    method: 'POST',
    path: '/tools/shutdown',
    tags: ['System'],
    summary: 'Shutdown Orthanc',
    description: 'Shutdown Orthanc',
  }),
  getToolsUnknownSopClassAccepted: oc.route({
    method: 'GET',
    path: '/tools/unknown-sop-class-accepted',
    tags: ['System'],
    summary: 'Is unknown SOP class accepted?',
    description: 'Shall Orthanc C-STORE SCP accept DICOM instances with an unknown SOP class UID?',
  }),
  putToolsUnknownSopClassAccepted: oc.route({
    method: 'PUT',
    path: '/tools/unknown-sop-class-accepted',
    tags: ['System'],
    summary: 'Set unknown SOP class accepted',
    description:
      'Set whether Orthanc C-STORE SCP should accept DICOM instances with an unknown SOP class UID',
  }),
}
