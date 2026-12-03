import { os } from '@orpc/server'
import * as v from 'valibot'

export const getInstances = os
  .route({
    method: 'GET',
    path: '/instances',
    tags: ['Instances'],
    summary: 'List the available instances',
    description: 'List the Orthanc identifiers of all the available DICOM instances',
  })
  .input(
    v.object({
      expand: v.optional(v.string()),
      full: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      requestedTags: v.optional(v.string()),
      short: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      since: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.any(),
      v.description(
        'JSON array containing either the Orthanc identifiers, or detailed information about the reported instances (if `expand` argument is provided)',
      ),
      v.metadata({
        examples: [
          [
            '055bfbaf-2aae936c-82ed5a9a-9267f8b7-416a4000',
            '62dc1ec1-9fc2dd9d-aa66eae1-0db608b1-e17f8ce8',
          ],
        ],
      }),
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
    v.pipe(
      v.partial(
        v.object({
          ID: v.pipe(v.string(), v.description('Orthanc identifier of the new instance')),
          ParentPatient: v.pipe(
            v.string(),
            v.description('Orthanc identifier of the parent patient'),
          ),
          ParentSeries: v.pipe(
            v.string(),
            v.description('Orthanc identifier of the parent series'),
          ),
          ParentStudy: v.pipe(v.string(), v.description('Orthanc identifier of the parent study')),
          Path: v.pipe(v.string(), v.description('Path to the new instance in the REST API')),
          Status: v.pipe(
            v.string(),
            v.description(
              'Can be `Success`, `AlreadyStored`, `Failure`, or `FilteredOut` (removed by some `NewInstanceFilter`)',
            ),
          ),
        }),
      ),
      v.description(
        'Information about the uploaded instance, or list of information for each uploaded instance in the case of ZIP archive',
      ),
      v.metadata({
        examples: [
          {
            ID: '19816330-cb02e1cf-df3a8fe8-bf510623-ccefe9f5',
            ParentPatient: 'ef9d77db-eb3b2bef-9b31fd3e-bf42ae46-dbdb0cc3',
            ParentSeries: '3774320f-ccda46d8-69ee8641-9e791cbf-3ecbbcc6',
            ParentStudy: '66c8e41e-ac3a9029-0b85e42a-8195ee0a-92c2e62e',
            Path: '/instances/19816330-cb02e1cf-df3a8fe8-bf510623-ccefe9f5',
            Status: 'Success',
          },
        ],
      }),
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
    v.object({
      id: v.string(),
      full: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      requestedTags: v.optional(v.string()),
      short: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.any(),
      v.description('Information about the DICOM instance'),
      v.metadata({
        examples: [
          {
            FileSize: 526744,
            FileUuid: 'dc031d9e-ef02-4871-821f-ffe445deb7c2',
            ID: 'd94d9a03-3003b047-a4affc69-322313b2-680530a2',
            IndexInSeries: 155,
            MainDicomTags: {
              AcquisitionNumber: '4',
              ImageOrientationPatient: '1\\0\\0\\0\\1\\0',
              ImagePositionPatient: '-249.51171875\\-458.51171875\\314',
              InstanceCreationDate: '20151217',
              InstanceCreationTime: '125204.215000',
              InstanceNumber: '155',
              SOPInstanceUID: '1.3.6.1.4.1.14519.5.2.1.2193.7172.168997935789297163075628247666',
            },
            ParentSeries: '52f4cb90-29d1d1a2-2ca34edd-4b8851fc-8cb269f2',
            Type: 'Instance',
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInstancesId = os
  .route({
    method: 'DELETE',
    path: '/instances/{id}',
    tags: ['Instances'],
    summary: 'Delete some instance',
    description: 'Delete the DICOM instance whose Orthanc identifier is provided in the URL',
  })
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      DicomVersion: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Version of the DICOM standard to be used for anonymization. Check out configuration option `DeidentifyLogsDicomVersion` for possible values.',
          ),
        ),
      ),
      Force: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Allow the modification of tags related to DICOM identifiers, at the risk of breaking the DICOM model of the real world',
          ),
        ),
      ),
      Keep: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'List of DICOM tags whose value must not be destroyed by the anonymization. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
          ),
        ),
      ),
      KeepPrivateTags: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Keep the private tags from the DICOM instances (defaults to `false`)'),
        ),
      ),
      KeepSource: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If set to `false`, instructs Orthanc to the remove original resources. By default, the original resources are kept in Orthanc.',
          ),
        ),
      ),
      PrivateCreator: v.optional(
        v.pipe(
          v.string(),
          v.description('The private creator to be used for private tags in `Replace`'),
        ),
      ),
      Remove: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'List of additional tags to be removed from the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
          ),
        ),
      ),
      Replace: v.optional(
        v.pipe(
          v.object({}),
          v.description(
            'Associative array to change the value of some DICOM tags in the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
          ),
        ),
      ),
      Transcode: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
          ),
        ),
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
  .input(v.object({ id: v.string(), full: v.optional(v.string()) }))
  .output(
    v.pipe(
      v.any(),
      v.description('JSON array containing the names of the attachments'),
      v.metadata({ examples: [['dicom', 'dicom-as-json']] }),
    ),
  )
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
  .input(v.object({ id: v.string(), name: v.string() }))
  .output(
    v.pipe(
      v.any(),
      v.description('List of the available operations'),
      v.metadata({
        examples: [
          [
            'compress',
            'compressed-data',
            'compressed-md5',
            'compressed-size',
            'data',
            'info',
            'is-compressed',
            'md5',
            'size',
            'uncompress',
            'verify-md5',
            'uuid',
          ],
        ],
      }),
    ),
  )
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
  .input(v.object({ id: v.string(), name: v.string() }))
  .output(v.pipe(v.any(), v.description('Empty JSON object in the case of a success')))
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
  .input(v.object({ id: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInstancesIdAttachmentsNameCompress = os
  .route({
    method: 'POST',
    path: '/instances/{id}/attachments/{name}/compress',
    tags: ['Instances'],
    summary: 'Compress attachment',
    description: 'Change the compression scheme that is used to store an attachment.',
  })
  .input(v.object({ id: v.string(), name: v.string() }))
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
  .input(v.object({ id: v.string(), name: v.string() }))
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
  .input(v.object({ id: v.string(), name: v.string() }))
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
  .input(v.object({ id: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdAttachmentsNameData = os
  .route({
    method: 'GET',
    path: '/instances/{id}/attachments/{name}/data',
    tags: ['Instances'],
    summary: 'Get attachment',
    description: 'Get the (binary) content of one attachment associated with the given instance',
  })
  .input(v.object({ id: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdAttachmentsNameInfo = os
  .route({
    method: 'GET',
    path: '/instances/{id}/attachments/{name}/info',
    tags: ['Instances'],
    summary: 'Get info about the attachment',
    description: 'Get all the information about the attachment associated with the given instance',
  })
  .input(v.object({ id: v.string(), name: v.string() }))
  .output(
    v.pipe(
      v.any(),
      v.description('JSON object containing the information about the attachment'),
      v.metadata({
        examples: [
          {
            CompressedMD5: '26f3fad6ca0c355f02d57c7fa6770248',
            CompressedSize: 526970,
            ContentType: 1,
            UncompressedMD5: '26f3fad6ca0c355f02d57c7fa6770248',
            UncompressedSize: 526970,
            Uuid: 'b7c99eb7-229f-464e-8f46-6878c8e79e5c',
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdAttachmentsNameIsCompressed = os
  .route({
    method: 'GET',
    path: '/instances/{id}/attachments/{name}/is-compressed',
    tags: ['Instances'],
    summary: 'Is attachment compressed?',
    description: 'Test whether the attachment has been stored as a compressed file on the disk.',
  })
  .input(v.object({ id: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdAttachmentsNameMd5 = os
  .route({
    method: 'GET',
    path: '/instances/{id}/attachments/{name}/md5',
    tags: ['Instances'],
    summary: 'Get MD5 of attachment',
    description: 'Get the MD5 hash of one attachment associated with the given instance',
  })
  .input(v.object({ id: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdAttachmentsNameSize = os
  .route({
    method: 'GET',
    path: '/instances/{id}/attachments/{name}/size',
    tags: ['Instances'],
    summary: 'Get size of attachment',
    description: 'Get the size of one attachment associated with the given instance',
  })
  .input(v.object({ id: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInstancesIdAttachmentsNameUncompress = os
  .route({
    method: 'POST',
    path: '/instances/{id}/attachments/{name}/uncompress',
    tags: ['Instances'],
    summary: 'Uncompress attachment',
    description: 'Change the compression scheme that is used to store an attachment.',
  })
  .input(v.object({ id: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInstancesIdAttachmentsNameVerifyMd5 = os
  .route({
    method: 'POST',
    path: '/instances/{id}/attachments/{name}/verify-md5',
    tags: ['Instances'],
    summary: 'Verify attachment',
    description: 'Verify that the attachment is not corrupted, by validating its MD5 hash',
  })
  .input(v.object({ id: v.string(), name: v.string() }))
  .output(v.pipe(v.any(), v.description('On success, a valid JSON object is returned')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdContent = os
  .route({
    method: 'GET',
    path: '/instances/{id}/content',
    tags: ['Instances'],
    summary: 'Get raw tag',
    description: 'Get the raw content of one DICOM tag in the hierarchy of DICOM dataset',
  })
  .input(v.object({ id: v.string(), '...': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInstancesIdExport = os
  .route({
    method: 'POST',
    path: '/instances/{id}/export',
    tags: ['Instances'],
    summary: 'Write DICOM onto filesystem',
    description: 'Write the DICOM file onto the filesystem where Orthanc is running',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdFile = os
  .route({
    method: 'GET',
    path: '/instances/{id}/file',
    tags: ['Instances'],
    summary: 'Download DICOM',
    description: 'Download one DICOM instance',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdFrames = os
  .route({
    method: 'GET',
    path: '/instances/{id}/frames',
    tags: ['Instances'],
    summary: 'List available frames',
    description: 'List the frames that are available in the DICOM instance of interest',
  })
  .input(v.object({ id: v.string() }))
  .output(
    v.pipe(
      v.any(),
      v.description('The list of the indices of the available frames'),
      v.metadata({ examples: [[0]] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdFramesFrame = os
  .route({
    method: 'GET',
    path: '/instances/{id}/frames/{frame}',
    tags: ['Other'],
    summary: 'List operations',
    description: 'List the available operations under URI `/instances/{id}/frames/{frame}/`',
  })
  .input(v.object({ frame: v.string(), id: v.string() }))
  .output(
    v.pipe(
      v.any(),
      v.description('List of the available operations'),
      v.metadata({
        examples: [
          [
            'image-int16',
            'image-uint16',
            'image-uint8',
            'matlab',
            'numpy',
            'preview',
            'raw',
            'raw.gz',
            'rendered',
          ],
        ],
      }),
    ),
  )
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
    v.object({
      frame: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      id: v.string(),
      quality: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      returnUnsupportedImage: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    v.object({
      frame: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      id: v.string(),
      quality: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      returnUnsupportedImage: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    v.object({
      frame: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      id: v.string(),
      quality: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      returnUnsupportedImage: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    v.object({
      frame: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      id: v.string(),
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
    v.object({
      frame: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      id: v.string(),
      compress: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      rescale: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
    v.object({
      frame: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      id: v.string(),
      quality: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      returnUnsupportedImage: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    v.object({
      frame: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      id: v.string(),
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
    v.object({
      frame: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      id: v.string(),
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
    v.object({
      frame: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      id: v.string(),
      height: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      quality: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      returnUnsupportedImage: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      smooth: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      width: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'window-center': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'window-width': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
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
    v.object({
      id: v.string(),
      short: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      simplify: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.any(),
      v.description('JSON object containing the DICOM tags and their associated value'),
      v.metadata({
        examples: [
          {
            '0002,0000': { Name: 'FileMetaInformationGroupLength', Type: 'String', Value: '202' },
            '0002,0002': {
              Name: 'MediaStorageSOPClassUID',
              Type: 'String',
              Value: '1.2.840.10008.5.1.4.1.1.2',
            },
            '0002,0003': {
              Name: 'MediaStorageSOPInstanceUID',
              Type: 'String',
              Value: '1.3.12.2.1107.5.1.4.54693.30000006100507010800000005269',
            },
            '0002,0010': {
              Name: 'TransferSyntaxUID',
              Type: 'String',
              Value: '1.2.840.10008.1.2.1',
            },
            '0002,0012': {
              Name: 'ImplementationClassUID',
              Type: 'String',
              Value: '1.3.6.1.4.1.19291.2.1',
            },
            '0002,0013': { Name: 'ImplementationVersionName', Type: 'String', Value: 'OSIRIX001' },
            '0002,0016': { Name: 'SourceApplicationEntityTitle', Type: 'String', Value: 'OSIRIX' },
          },
        ],
      }),
    ),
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
    v.object({
      id: v.string(),
      quality: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      returnUnsupportedImage: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    v.object({
      id: v.string(),
      quality: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      returnUnsupportedImage: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    v.object({
      id: v.string(),
      quality: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      returnUnsupportedImage: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancesIdMetadata = os
  .route({
    method: 'GET',
    path: '/instances/{id}/metadata',
    tags: ['Instances'],
    summary: 'List metadata',
    description: 'Get the list of metadata that are associated with the given instance',
  })
  .input(v.object({ id: v.string(), expand: v.optional(v.string()) }))
  .output(
    v.pipe(
      v.any(),
      v.description(
        'JSON array containing the names of the available metadata, or JSON associative array mapping metadata to their values (if `expand` argument is provided)',
      ),
      v.metadata({
        examples: [
          [
            'IndexInSeries',
            'ReceptionDate',
            'RemoteAET',
            'Origin',
            'TransferSyntax',
            'SopClassUid',
            'RemoteIP',
            'HttpUsername',
          ],
        ],
      }),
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
  .input(v.object({ id: v.string(), name: v.string() }))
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
  .input(v.object({ id: v.string(), name: v.string() }))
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
  .input(v.object({ id: v.string(), name: v.string() }))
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
    v.object({
      id: v.string(),
      Force: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Allow the modification of tags related to DICOM identifiers, at the risk of breaking the DICOM model of the real world',
          ),
        ),
      ),
      Keep: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Keep the original value of the specified tags, to be chosen among the `StudyInstanceUID`, `SeriesInstanceUID` and `SOPInstanceUID` tags. Avoid this feature as much as possible, as this breaks the DICOM model of the real world.',
          ),
        ),
      ),
      KeepSource: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If set to `false`, instructs Orthanc to the remove original resources. By default, the original resources are kept in Orthanc.',
          ),
        ),
      ),
      PrivateCreator: v.optional(
        v.pipe(
          v.string(),
          v.description('The private creator to be used for private tags in `Replace`'),
        ),
      ),
      Remove: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'List of tags that must be removed from the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
          ),
        ),
      ),
      RemovePrivateTags: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Remove the private tags from the DICOM instances (defaults to `false`)'),
        ),
      ),
      Replace: v.optional(
        v.pipe(
          v.object({}),
          v.description(
            'Associative array to change the value of some DICOM tags in the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
          ),
        ),
      ),
      Transcode: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
          ),
        ),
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
    v.object({
      id: v.string(),
      'ignore-length': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      short: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      simplify: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.any(),
      v.description('Information about the DICOM instance'),
      v.metadata({
        examples: [
          {
            '0008,0005': { Name: 'SpecificCharacterSet', Type: 'String', Value: 'ISO_IR 192' },
            '0008,0012': { Name: 'InstanceCreationDate', Type: 'String', Value: '20151217' },
            '0008,0013': { Name: 'InstanceCreationTime', Type: 'String', Value: '125204.215000' },
            '0008,0016': {
              Name: 'SOPClassUID',
              Type: 'String',
              Value: '1.2.840.10008.5.1.4.1.1.2',
            },
            '0008,0018': {
              Name: 'SOPInstanceUID',
              Type: 'String',
              Value: '1.3.6.1.4.1.14519.5.2.1.2193.7172.168997935789297163075628247666',
            },
            '0020,0013': { Name: 'InstanceNumber', Type: 'String', Value: '155' },
            '0028,0303': {
              Name: 'LongitudinalTemporalInformationModified',
              Type: 'String',
              Value: 'MODIFIED',
            },
          },
        ],
      }),
    ),
  )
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
    v.object({
      id: v.string(),
      compress: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      rescale: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
    v.object({
      id: v.string(),
      full: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      requestedTags: v.optional(v.string()),
      short: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.any(),
      v.description('Information about the parent DICOM patient'),
      v.metadata({
        examples: [
          {
            ID: '65ce8003-696b2eb6-03adeee7-6561ce8e-3e03f13a',
            IsStable: true,
            LastUpdate: '20200803T131236',
            MainDicomTags: {
              PatientBirthDate: '',
              PatientID: 'HN_P001',
              PatientName: 'HN_P001',
              PatientSex: 'M',
            },
            Studies: ['1c379a23-9fd28bba-02b60e5b-850ff34e-4349f09b'],
            Type: 'Patient',
          },
        ],
      }),
    ),
  )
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      quality: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      returnUnsupportedImage: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    v.object({
      id: v.string(),
      ReconstructFiles: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Also reconstruct the files of the resources (e.g: apply IngestTranscoding, StorageCompression). 'false' by default. (New in Orthanc 1.11.0)",
          ),
        ),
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
    v.object({
      id: v.string(),
      height: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      quality: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      returnUnsupportedImage: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      smooth: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      width: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'window-center': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'window-width': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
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
    v.object({
      id: v.string(),
      full: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      requestedTags: v.optional(v.string()),
      short: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.any(),
      v.description('Information about the parent DICOM series'),
      v.metadata({
        examples: [
          {
            ExpectedNumberOfInstances: null,
            ID: '52f4cb90-29d1d1a2-2ca34edd-4b8851fc-8cb269f2',
            Instances: [
              'ccc7cee2-81566098-5531d590-57b3c148-1787d177',
              'af464afa-bf0c7970-02a3c666-337a8df8-1d955e27',
              '42616941-88cbd2a7-f30ceecb-3f53b658-c641372c',
              '1470f579-11b80cb9-ecf22279-041175d9-d8f3c3ef',
              '373622cf-43a0259b-ebf55c2a-02e5ef32-1a3115f0',
              '72b68848-9729ad79-e8762db4-50d97dd3-f3591322',
              '73e2f25f-aa47b7ba-5d1c6e7b-91b98261-a195316e',
              'c22831de-6ddaa06c-1f877da5-400a8f03-83668321',
              '0c322d30-98af6f31-0bd59c19-99e07f68-317aeb3b',
              'dd69d888-f3065dac-a47c947c-1aed47c8-fc181d11',
              '...',
            ],
            IsStable: true,
            LastUpdate: '20200803T131236',
            MainDicomTags: {
              BodyPartExamined: 'CHEST',
              ImageOrientationPatient: '1\\0\\0\\0\\1\\0',
              Manufacturer: 'SIEMENS',
              Modality: 'CT',
              SeriesDate: '20091022',
              SeriesDescription: 'HEAD/NECK  2.0  B30s',
              SeriesInstanceUID: '1.3.6.1.4.1.14519.5.2.1.2193.7172.215111709746721743805035350686',
              SeriesNumber: '4',
              SeriesTime: '173151.203000',
            },
            ParentStudy: '1c379a23-9fd28bba-02b60e5b-850ff34e-4349f09b',
            Status: 'Unknown',
            Type: 'Series',
          },
        ],
      }),
    ),
  )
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
    v.object({
      id: v.string(),
      'ignore-length': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.any(),
      v.description('JSON object containing the DICOM tags and their associated value'),
      v.metadata({
        examples: [
          {
            AccessionNumber: '0',
            AcquisitionDate: '20061005',
            AcquisitionNumber: '3',
            AcquisitionTime: '101812.967223',
            BitsAllocated: '16',
            BitsStored: '12',
            BodyPartExamined: 'EXTREMITY',
            Columns: '512',
            ContentDate: '20061005',
            ContentTime: '101812.967223',
            '{...}': '...',
          },
        ],
      }),
    ),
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
  .input(v.object({ id: v.string() }))
  .output(
    v.pipe(
      v.partial(
        v.object({
          DicomDiskSize: v.pipe(
            v.string(),
            v.description(
              'Size on the disk of the DICOM instances associated with the instance, expressed in bytes',
            ),
          ),
          DicomDiskSizeMB: v.pipe(
            v.number(),
            v.description(
              'Size on the disk of the DICOM instances associated with the instance, expressed in megabytes (MB)',
            ),
          ),
          DicomUncompressedSize: v.pipe(
            v.string(),
            v.description(
              'Size on the disk of the uncompressed DICOM instances associated with the instance, expressed in bytes',
            ),
          ),
          DicomUncompressedSizeMB: v.pipe(
            v.number(),
            v.description(
              'Size on the disk of the uncompressed DICOM instances associated with the instance, expressed in megabytes (MB)',
            ),
          ),
          DiskSize: v.pipe(
            v.string(),
            v.description(
              'Size of the instance on the disk in bytes, expressed as a string for 64bit compatibility with JSON',
            ),
          ),
          DiskSizeMB: v.pipe(
            v.number(),
            v.description('Size of the instance on the disk, expressed in megabytes (MB)'),
          ),
          UncompressedSize: v.pipe(
            v.string(),
            v.description(
              'Size of the instance after decompression in bytes, expressed as a string for 64bit compatibility with JSON',
            ),
          ),
          UncompressedSizeMB: v.pipe(
            v.number(),
            v.description(
              'Size of the instance after decompression, expressed in megabytes (MB). This is different from `DiskSizeMB` iff `StorageCompression` is `true`.',
            ),
          ),
        }),
      ),
      v.description(''),
      v.metadata({
        examples: [
          {
            DicomDiskSize: '526744',
            DicomDiskSizeMB: 0,
            DicomUncompressedSize: '526744',
            DicomUncompressedSizeMB: 0,
            DiskSize: '539420',
            DiskSizeMB: 0,
            UncompressedSize: '539420',
            UncompressedSizeMB: 0,
          },
        ],
      }),
    ),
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
    v.object({
      id: v.string(),
      full: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      requestedTags: v.optional(v.string()),
      short: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.any(),
      v.description('Information about the parent DICOM study'),
      v.metadata({
        examples: [
          {
            ID: '1c379a23-9fd28bba-02b60e5b-850ff34e-4349f09b',
            IsStable: true,
            LastUpdate: '20200803T131236',
            MainDicomTags: {
              AccessionNumber: '2819497684894126',
              ReferringPhysicianName: '',
              StudyDate: '20091022',
              StudyDescription: 'RT^HEAD_NECK (Adult)',
              StudyID: '',
              StudyInstanceUID: '1.3.6.1.4.1.14519.5.2.1.2193.7172.847236098565581057121195872945',
              StudyTime: '172721.327000',
            },
            ParentPatient: '65ce8003-696b2eb6-03adeee7-6561ce8e-3e03f13a',
            PatientMainDicomTags: {
              PatientBirthDate: '',
              PatientID: 'HN_P001',
              PatientName: 'HN_P001',
              PatientSex: 'M',
            },
            Series: [
              '9c7031b2-97909802-c35563e6-168bf0af-5cfbdce4',
              '1d9c4560-6480f3d9-0a4d3654-65715f38-755ad2e0',
              '52f4cb90-29d1d1a2-2ca34edd-4b8851fc-8cb269f2',
            ],
            Type: 'Study',
          },
        ],
      }),
    ),
  )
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
    v.object({
      id: v.string(),
      'ignore-length': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      short: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      simplify: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.any(),
      v.description('JSON object containing the DICOM tags and their associated value'),
      v.metadata({
        examples: [
          {
            '0008,0005': { Name: 'SpecificCharacterSet', Type: 'String', Value: 'ISO_IR 100' },
            '0008,0008': {
              Name: 'ImageType',
              Type: 'String',
              Value: 'ORIGINAL\\PRIMARY\\AXIAL\\CT_SOM5 SPI',
            },
            '0008,0016': {
              Name: 'SOPClassUID',
              Type: 'String',
              Value: '1.2.840.10008.5.1.4.1.1.2',
            },
            '0008,0018': {
              Name: 'SOPInstanceUID',
              Type: 'String',
              Value: '1.3.12.2.1107.5.1.4.54693.30000006100507010800000005269',
            },
            '0008,0020': { Name: 'StudyDate', Type: 'String', Value: '20061005' },
            '0008,0021': { Name: 'SeriesDate', Type: 'String', Value: '20061005' },
            '0008,0022': { Name: 'AcquisitionDate', Type: 'String', Value: '20061005' },
            '0008,0023': { Name: 'ContentDate', Type: 'String', Value: '20061005' },
            '0008,0030': { Name: 'StudyTime', Type: 'String', Value: '101556.921000' },
            '0008,0031': { Name: 'SeriesTime', Type: 'String', Value: '102051.046000' },
            '{...}': '...',
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
