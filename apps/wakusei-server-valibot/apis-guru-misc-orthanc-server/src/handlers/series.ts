import { os } from '@orpc/server'
import * as v from 'valibot'

export const getSeries = os
  .route({
    method: 'GET',
    path: '/series',
    tags: ['Series'],
    summary: 'List the available series',
    description: 'List the Orthanc identifiers of all the available DICOM series',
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
        'JSON array containing either the Orthanc identifiers, or detailed information about the reported series (if `expand` argument is provided)',
      ),
      v.metadata({
        examples: [
          [
            '318603c5-03e8cffc-a82b6ee1-3ccd3c1e-18d7e3bb',
            '7124dba7-09803f33-98b73826-33f14632-ea842d29',
          ],
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeriesId = os
  .route({
    method: 'GET',
    path: '/series/{id}',
    tags: ['Series'],
    summary: 'Get information about some series',
    description:
      'Get detailed information about the DICOM series whose Orthanc identifier is provided in the URL',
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
      v.description('Information about the DICOM series'),
      v.metadata({
        examples: [
          {
            ExpectedNumberOfInstances: null,
            ID: '37836232-d13a2350-fa1dedc5-962b31aa-010f8e52',
            Instances: ['6582b1c0-292ad5ab-ba0f088f-f7a1766f-9a29a54f'],
            IsStable: true,
            LastUpdate: '20180414T091542',
            MainDicomTags: {
              ImageOrientationPatient: '0\\1\\0\\0\\0\\-1',
              Manufacturer: 'Philips',
              Modality: 'CT',
              PerformedProcedureStepDescription: 'CT2 tête, face, sinus',
              ProtocolName: 'COU 2 mm/Neck/Sv',
              SeriesInstanceUID: '1.2.840.113704.1.111.5692.1127828999.2',
              SeriesNumber: '2276',
              StationName: 'ctrad',
            },
            ParentStudy: '49974143-ec23cb52-6b2a1c46-14d5daa0-0822ce1a',
            Status: 'Unknown',
            Type: 'Series',
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSeriesId = os
  .route({
    method: 'DELETE',
    path: '/series/{id}',
    tags: ['Series'],
    summary: 'Delete some series',
    description: 'Delete the DICOM series whose Orthanc identifier is provided in the URL',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSeriesIdAnonymize = os
  .route({
    method: 'POST',
    path: '/series/{id}/anonymize',
    tags: ['Series'],
    summary: 'Anonymize series',
    description:
      'Start a job that will anonymize all the DICOM instances within the series whose identifier is provided in the URL. The modified DICOM instances will be stored into a brand new series, whose Orthanc identifiers will be returned by the job. https://book.orthanc-server.com/users/anonymization.html#anonymization-of-patients-studies-or-series',
  })
  .input(
    v.object({
      id: v.string(),
      Asynchronous: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
          ),
        ),
      ),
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
      Permissive: v.optional(
        v.pipe(
          v.boolean(),
          v.description('If `true`, ignore errors during the individual steps of the job.'),
        ),
      ),
      Priority: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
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
      Synchronous: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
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
  .output(
    v.pipe(
      v.partial(
        v.object({
          ID: v.pipe(v.string(), v.description('In asynchronous mode, identifier of the job')),
          Path: v.pipe(
            v.string(),
            v.description('In asynchronous mode, path to access the job in the REST API'),
          ),
        }),
      ),
      v.description(''),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeriesIdArchive = os
  .route({
    method: 'GET',
    path: '/series/{id}/archive',
    tags: ['Series'],
    summary: 'Create ZIP archive',
    description:
      'Synchronously create a ZIP archive containing the DICOM series whose Orthanc identifier is provided in the URL. This flavor is synchronous, which might *not* be desirable to archive large amount of data, as it might lead to network timeouts. Prefer the asynchronous version using `POST` method.',
  })
  .input(
    v.object({
      id: v.string(),
      filename: v.optional(v.string()),
      transcode: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSeriesIdArchive = os
  .route({
    method: 'POST',
    path: '/series/{id}/archive',
    tags: ['Series'],
    summary: 'Create ZIP archive',
    description:
      'Create a ZIP archive containing the DICOM series whose Orthanc identifier is provided in the URL',
  })
  .input(
    v.object({
      id: v.string(),
      Asynchronous: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If `true`, create the archive in asynchronous mode, which means that a job is submitted to create the archive in background.',
          ),
        ),
      ),
      Priority: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
          ),
        ),
      ),
      Synchronous: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If `true`, create the archive in synchronous mode, which means that the HTTP answer will directly contain the ZIP file. This is the default, easy behavior. However, if global configuration option "SynchronousZipStream" is set to "false", asynchronous transfers should be preferred for large amount of data, as the creation of the temporary file might lead to network timeouts.',
          ),
        ),
      ),
      Transcode: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If present, the DICOM files in the archive will be transcoded to the provided transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
          ),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.partial(
        v.object({
          ID: v.pipe(v.string(), v.description('Identifier of the job')),
          Path: v.pipe(v.string(), v.description('Path to access the job in the REST API')),
        }),
      ),
      v.description(
        'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeriesIdAttachments = os
  .route({
    method: 'GET',
    path: '/series/{id}/attachments',
    tags: ['Series'],
    summary: 'List attachments',
    description: 'Get the list of attachments that are associated with the given series',
  })
  .input(v.object({ id: v.string(), full: v.optional(v.string()) }))
  .output(
    v.pipe(
      v.any(),
      v.description('JSON array containing the names of the attachments'),
      v.metadata({ examples: [[]] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeriesIdAttachmentsName = os
  .route({
    method: 'GET',
    path: '/series/{id}/attachments/{name}',
    tags: ['Other'],
    summary: 'List operations on attachments',
    description:
      'Get the list of the operations that are available for attachments associated with the given series',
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

export const putSeriesIdAttachmentsName = os
  .route({
    method: 'PUT',
    path: '/series/{id}/attachments/{name}',
    tags: ['Series'],
    summary: 'Set attachment',
    description:
      'Attach a file to the given DICOM series. This call will fail if trying to modify a system attachment (i.e. whose index is < 1024).',
  })
  .input(v.object({ id: v.string(), name: v.string() }))
  .output(v.pipe(v.any(), v.description('Empty JSON object in the case of a success')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSeriesIdAttachmentsName = os
  .route({
    method: 'DELETE',
    path: '/series/{id}/attachments/{name}',
    tags: ['Series'],
    summary: 'Delete attachment',
    description:
      'Delete an attachment associated with the given DICOM series. This call will fail if trying to delete a system attachment (i.e. whose index is < 1024).',
  })
  .input(v.object({ id: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSeriesIdAttachmentsNameCompress = os
  .route({
    method: 'POST',
    path: '/series/{id}/attachments/{name}/compress',
    tags: ['Series'],
    summary: 'Compress attachment',
    description: 'Change the compression scheme that is used to store an attachment.',
  })
  .input(v.object({ id: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeriesIdAttachmentsNameCompressedData = os
  .route({
    method: 'GET',
    path: '/series/{id}/attachments/{name}/compressed-data',
    tags: ['Series'],
    summary: 'Get attachment (no decompression)',
    description:
      'Get the (binary) content of one attachment associated with the given series. The attachment will not be decompressed if `StorageCompression` is `true`.',
  })
  .input(v.object({ id: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeriesIdAttachmentsNameCompressedMd5 = os
  .route({
    method: 'GET',
    path: '/series/{id}/attachments/{name}/compressed-md5',
    tags: ['Series'],
    summary: 'Get MD5 of attachment on disk',
    description:
      'Get the MD5 hash of one attachment associated with the given series, as stored on the disk. This is different from `.../md5` iff `EnableStorage` is `true`.',
  })
  .input(v.object({ id: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeriesIdAttachmentsNameCompressedSize = os
  .route({
    method: 'GET',
    path: '/series/{id}/attachments/{name}/compressed-size',
    tags: ['Series'],
    summary: 'Get size of attachment on disk',
    description:
      'Get the size of one attachment associated with the given series, as stored on the disk. This is different from `.../size` iff `EnableStorage` is `true`.',
  })
  .input(v.object({ id: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeriesIdAttachmentsNameData = os
  .route({
    method: 'GET',
    path: '/series/{id}/attachments/{name}/data',
    tags: ['Series'],
    summary: 'Get attachment',
    description: 'Get the (binary) content of one attachment associated with the given series',
  })
  .input(v.object({ id: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeriesIdAttachmentsNameInfo = os
  .route({
    method: 'GET',
    path: '/series/{id}/attachments/{name}/info',
    tags: ['Series'],
    summary: 'Get info about the attachment',
    description: 'Get all the information about the attachment associated with the given series',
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

export const getSeriesIdAttachmentsNameIsCompressed = os
  .route({
    method: 'GET',
    path: '/series/{id}/attachments/{name}/is-compressed',
    tags: ['Series'],
    summary: 'Is attachment compressed?',
    description: 'Test whether the attachment has been stored as a compressed file on the disk.',
  })
  .input(v.object({ id: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeriesIdAttachmentsNameMd5 = os
  .route({
    method: 'GET',
    path: '/series/{id}/attachments/{name}/md5',
    tags: ['Series'],
    summary: 'Get MD5 of attachment',
    description: 'Get the MD5 hash of one attachment associated with the given series',
  })
  .input(v.object({ id: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeriesIdAttachmentsNameSize = os
  .route({
    method: 'GET',
    path: '/series/{id}/attachments/{name}/size',
    tags: ['Series'],
    summary: 'Get size of attachment',
    description: 'Get the size of one attachment associated with the given series',
  })
  .input(v.object({ id: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSeriesIdAttachmentsNameUncompress = os
  .route({
    method: 'POST',
    path: '/series/{id}/attachments/{name}/uncompress',
    tags: ['Series'],
    summary: 'Uncompress attachment',
    description: 'Change the compression scheme that is used to store an attachment.',
  })
  .input(v.object({ id: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSeriesIdAttachmentsNameVerifyMd5 = os
  .route({
    method: 'POST',
    path: '/series/{id}/attachments/{name}/verify-md5',
    tags: ['Series'],
    summary: 'Verify attachment',
    description: 'Verify that the attachment is not corrupted, by validating its MD5 hash',
  })
  .input(v.object({ id: v.string(), name: v.string() }))
  .output(v.pipe(v.any(), v.description('On success, a valid JSON object is returned')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeriesIdInstances = os
  .route({
    method: 'GET',
    path: '/series/{id}/instances',
    tags: ['Series'],
    summary: 'Get child instances',
    description:
      'Get detailed information about the child instances of the DICOM series whose Orthanc identifier is provided in the URL',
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
      v.description('JSON array containing information about the child DICOM instances'),
      v.metadata({
        examples: [
          [
            {
              FileSize: 368852,
              FileUuid: '9016272a-ee8c-41b2-afc6-dcfe06dd3be8',
              ID: '6582b1c0-292ad5ab-ba0f088f-f7a1766f-9a29a54f',
              IndexInSeries: 1,
              MainDicomTags: {
                ImagePositionPatient: '0\\-159\\-425.915649',
                InstanceCreationDate: '20050927',
                InstanceCreationTime: '155030.000000',
                InstanceNumber: '1',
                SOPInstanceUID: '1.2.840.113704.7.1.1.6632.1127829031.2',
              },
              '{...}': '...',
            },
          ],
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeriesIdInstancesTags = os
  .route({
    method: 'GET',
    path: '/series/{id}/instances-tags',
    tags: ['Series'],
    summary: 'Get tags of instances',
    description:
      'Get the tags of all the child instances of the DICOM series whose Orthanc identifier is provided in the URL',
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
      v.description(
        'JSON object associating the Orthanc identifiers of the instances, with the values of their DICOM tags',
      ),
      v.metadata({
        examples: [
          {
            '6582b1c0-292ad5ab-ba0f088f-f7a1766f-9a29a54f': {
              '0008,0005': { Name: 'SpecificCharacterSet', Type: 'String', Value: 'ISO_IR 100' },
              '0008,0008': {
                Name: 'ImageType',
                Type: 'String',
                Value: 'ORIGINAL\\PRIMARY\\LOCALIZER\\ES',
              },
              '0008,0012': { Name: 'InstanceCreationDate', Type: 'String', Value: '20050927' },
              '0008,0013': { Name: 'InstanceCreationTime', Type: 'String', Value: '155030.000000' },
              '0008,0016': {
                Name: 'SOPClassUID',
                Type: 'String',
                Value: '1.2.840.10008.5.1.4.1.1.2',
              },
              '{...}': '...',
            },
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeriesIdMedia = os
  .route({
    method: 'GET',
    path: '/series/{id}/media',
    tags: ['Series'],
    summary: 'Create DICOMDIR media',
    description:
      'Synchronously create a DICOMDIR media containing the DICOM series whose Orthanc identifier is provided in the URL. This flavor is synchronous, which might *not* be desirable to archive large amount of data, as it might lead to network timeouts. Prefer the asynchronous version using `POST` method.',
  })
  .input(
    v.object({
      id: v.string(),
      extended: v.optional(v.string()),
      filename: v.optional(v.string()),
      transcode: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSeriesIdMedia = os
  .route({
    method: 'POST',
    path: '/series/{id}/media',
    tags: ['Series'],
    summary: 'Create DICOMDIR media',
    description:
      'Create a DICOMDIR media containing the DICOM series whose Orthanc identifier is provided in the URL',
  })
  .input(
    v.object({
      id: v.string(),
      Asynchronous: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If `true`, create the archive in asynchronous mode, which means that a job is submitted to create the archive in background.',
          ),
        ),
      ),
      Extended: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If `true`, will include additional tags such as `SeriesDescription`, leading to a so-called *extended DICOMDIR*. Default value is `false`.',
          ),
        ),
      ),
      Priority: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
          ),
        ),
      ),
      Synchronous: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If `true`, create the archive in synchronous mode, which means that the HTTP answer will directly contain the ZIP file. This is the default, easy behavior. However, if global configuration option "SynchronousZipStream" is set to "false", asynchronous transfers should be preferred for large amount of data, as the creation of the temporary file might lead to network timeouts.',
          ),
        ),
      ),
      Transcode: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If present, the DICOM files in the archive will be transcoded to the provided transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
          ),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.partial(
        v.object({
          ID: v.pipe(v.string(), v.description('Identifier of the job')),
          Path: v.pipe(v.string(), v.description('Path to access the job in the REST API')),
        }),
      ),
      v.description(
        'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeriesIdMetadata = os
  .route({
    method: 'GET',
    path: '/series/{id}/metadata',
    tags: ['Series'],
    summary: 'List metadata',
    description: 'Get the list of metadata that are associated with the given series',
  })
  .input(v.object({ id: v.string(), expand: v.optional(v.string()) }))
  .output(
    v.pipe(
      v.any(),
      v.description(
        'JSON array containing the names of the available metadata, or JSON associative array mapping metadata to their values (if `expand` argument is provided)',
      ),
      v.metadata({ examples: [['LastUpdate']] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeriesIdMetadataName = os
  .route({
    method: 'GET',
    path: '/series/{id}/metadata/{name}',
    tags: ['Series'],
    summary: 'Get metadata',
    description: 'Get the value of a metadata that is associated with the given series',
  })
  .input(v.object({ id: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSeriesIdMetadataName = os
  .route({
    method: 'PUT',
    path: '/series/{id}/metadata/{name}',
    tags: ['Series'],
    summary: 'Set metadata',
    description:
      'Set the value of some metadata in the given DICOM series. This call will fail if trying to modify a system metadata (i.e. whose index is < 1024).',
  })
  .input(v.object({ id: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSeriesIdMetadataName = os
  .route({
    method: 'DELETE',
    path: '/series/{id}/metadata/{name}',
    tags: ['Series'],
    summary: 'Delete metadata',
    description:
      'Delete some metadata associated with the given DICOM series. This call will fail if trying to delete a system metadata (i.e. whose index is < 1024).',
  })
  .input(v.object({ id: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSeriesIdModify = os
  .route({
    method: 'POST',
    path: '/series/{id}/modify',
    tags: ['Series'],
    summary: 'Modify series',
    description:
      'Start a job that will modify all the DICOM instances within the series whose identifier is provided in the URL. The modified DICOM instances will be stored into a brand new series, whose Orthanc identifiers will be returned by the job. https://book.orthanc-server.com/users/anonymization.html#modification-of-studies-or-series',
  })
  .input(
    v.object({
      id: v.string(),
      Asynchronous: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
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
      Permissive: v.optional(
        v.pipe(
          v.boolean(),
          v.description('If `true`, ignore errors during the individual steps of the job.'),
        ),
      ),
      Priority: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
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
      Synchronous: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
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
  .output(
    v.pipe(
      v.partial(
        v.object({
          ID: v.pipe(v.string(), v.description('In asynchronous mode, identifier of the job')),
          Path: v.pipe(
            v.string(),
            v.description('In asynchronous mode, path to access the job in the REST API'),
          ),
        }),
      ),
      v.description(''),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeriesIdModule = os
  .route({
    method: 'GET',
    path: '/series/{id}/module',
    tags: ['Series'],
    summary: 'Get series module',
    description:
      'Get the series module of the DICOM series whose Orthanc identifier is provided in the URL',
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
      v.description('Information about the DICOM series'),
      v.metadata({
        examples: [
          {
            '0008,0060': { Name: 'Modality', Type: 'String', Value: 'CT' },
            '0008,1111': {
              Name: 'ReferencedPerformedProcedureStepSequence',
              Type: 'Sequence',
              Value: [
                {
                  '0008,1150': {
                    Name: 'ReferencedSOPClassUID',
                    Type: 'String',
                    Value: '1.2.840.10008.3.1.2.3.3',
                  },
                  '0008,1155': {
                    Name: 'ReferencedSOPInstanceUID',
                    Type: 'String',
                    Value: '1.2.840.113704.1.111.4496.1127828841.54',
                  },
                },
              ],
            },
            '0018,1030': { Name: 'ProtocolName', Type: 'String', Value: 'COU 2 mm/Neck/Sv' },
            '0018,5100': { Name: 'PatientPosition', Type: 'String', Value: 'HFS' },
            '0020,000e': {
              Name: 'SeriesInstanceUID',
              Type: 'String',
              Value: '1.2.840.113704.1.111.5692.1127828999.2',
            },
            '0020,0011': { Name: 'SeriesNumber', Type: 'String', Value: '2276' },
            '0040,0253': {
              Name: 'PerformedProcedureStepID',
              Type: 'String',
              Value: 'A10011234815',
            },
            '0040,0254': {
              Name: 'PerformedProcedureStepDescription',
              Type: 'String',
              Value: 'CT2 tête, face, sinus',
            },
            '0040,0260': {
              Name: 'PerformedProtocolCodeSequence',
              Type: 'Sequence',
              Value: [
                {
                  '0008,0100': { Name: 'CodeValue', Type: 'String', Value: 'CTTETE' },
                  '0008,0102': { Name: 'CodingSchemeDesignator', Type: 'String', Value: 'XPLORE' },
                  '0008,0104': {
                    Name: 'CodeMeaning',
                    Type: 'String',
                    Value: 'CT2 tête, face, sinus',
                  },
                },
              ],
            },
            '0040,0275': {
              Name: 'RequestAttributesSequence',
              Type: 'Sequence',
              Value: [
                {
                  '0040,0007': {
                    Name: 'ScheduledProcedureStepDescription',
                    Type: 'String',
                    Value: 'CT2 tête, face, sinus',
                  },
                  '0040,0008': {
                    Name: 'ScheduledProtocolCodeSequence',
                    Type: 'Sequence',
                    Value: [
                      {
                        '0008,0100': { Name: 'CodeValue', Type: 'String', Value: 'CTTETE' },
                        '0008,0102': {
                          Name: 'CodingSchemeDesignator',
                          Type: 'String',
                          Value: 'XPLORE',
                        },
                        '0008,0104': {
                          Name: 'CodeMeaning',
                          Type: 'String',
                          Value: 'CT2 TÊTE, FACE, SINUS',
                        },
                      },
                    ],
                  },
                  '0040,0009': {
                    Name: 'ScheduledProcedureStepID',
                    Type: 'String',
                    Value: 'A10011234815',
                  },
                  '0040,1001': {
                    Name: 'RequestedProcedureID',
                    Type: 'String',
                    Value: 'A10011234814',
                  },
                },
              ],
            },
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeriesIdNumpy = os
  .route({
    method: 'GET',
    path: '/series/{id}/numpy',
    tags: ['Series'],
    summary: 'Decode series for numpy',
    description:
      'Decode the given DICOM series, for use with numpy in Python. The numpy array has 4 dimensions: (frame, height, width, color channel).',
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

export const getSeriesIdOrderedSlices = os
  .route({
    method: 'GET',
    path: '/series/{id}/ordered-slices',
    tags: ['Series'],
    summary: 'Order the slices',
    description:
      'Sort the instances and frames (slices) of the DICOM series whose Orthanc identifier is provided in the URL. This URI is essentially used by the Orthanc Web viewer and by the Osimis Web viewer.',
    deprecated: true,
  })
  .input(v.object({ id: v.string() }))
  .output(
    v.pipe(
      v.partial(
        v.object({
          Dicom: v.pipe(
            v.array(v.string()),
            v.description('Ordered list of paths to DICOM instances'),
          ),
          Slices: v.pipe(
            v.array(v.string()),
            v.description(
              'Ordered list of paths to frames. It is recommended to use this field, as it is also valid in the case of multiframe images.',
            ),
          ),
          SlicesShort: v.pipe(
            v.array(v.object({})),
            v.description('Same information as the `Slices` field, but in a compact form'),
          ),
          Type: v.pipe(
            v.string(),
            v.description(
              'Can be `Volume` (for 3D volumes) or `Sequence` (notably for cine images)',
            ),
          ),
        }),
      ),
      v.description(''),
      v.metadata({
        examples: [
          {
            Dicom: [
              '/instances/fa1fc64f-e7a051a7-c1233b31-e19bca08-54629531/file',
              '/instances/f5701efb-98170697-404d15f6-59baf69e-4e8ddfae/file',
              '/instances/3b2a215c-2560d4b0-e3730c07-87d3fa7d-3fef44ed/file',
              '/instances/6059d07c-02ae8c74-9436dc7c-007b4d5d-4c770a30/file',
              '/instances/99264275-213c3190-73251bdc-97ccfdb4-1f9656d9/file',
              '/instances/40df6ac1-5ec86316-035ff3c1-07e5c8a8-f6cbd37c/file',
              '/instances/08ff3a1a-c8fb57d9-4e24d9cb-2ed22b80-0ff7461e/file',
              '/instances/6fe353dd-544ce7af-58ce22dd-ab67370c-873330fc/file',
              '/instances/3ad70bbe-bc51faff-860461d2-44745ccf-0ebbbbc8/file',
              '/instances/9058e01a-31a7d982-1691e575-a8607d94-29a9aaca/file',
              '...',
            ],
            Slices: [
              '/instances/fa1fc64f-e7a051a7-c1233b31-e19bca08-54629531/frames/0',
              '/instances/f5701efb-98170697-404d15f6-59baf69e-4e8ddfae/frames/0',
              '/instances/3b2a215c-2560d4b0-e3730c07-87d3fa7d-3fef44ed/frames/0',
              '/instances/6059d07c-02ae8c74-9436dc7c-007b4d5d-4c770a30/frames/0',
              '/instances/99264275-213c3190-73251bdc-97ccfdb4-1f9656d9/frames/0',
              '/instances/40df6ac1-5ec86316-035ff3c1-07e5c8a8-f6cbd37c/frames/0',
              '/instances/08ff3a1a-c8fb57d9-4e24d9cb-2ed22b80-0ff7461e/frames/0',
              '/instances/6fe353dd-544ce7af-58ce22dd-ab67370c-873330fc/frames/0',
              '/instances/3ad70bbe-bc51faff-860461d2-44745ccf-0ebbbbc8/frames/0',
              '/instances/9058e01a-31a7d982-1691e575-a8607d94-29a9aaca/frames/0',
              '...',
            ],
            SlicesShort: [
              ['fa1fc64f-e7a051a7-c1233b31-e19bca08-54629531', 0, 1],
              ['f5701efb-98170697-404d15f6-59baf69e-4e8ddfae', 0, 1],
              ['3b2a215c-2560d4b0-e3730c07-87d3fa7d-3fef44ed', 0, 1],
              ['6059d07c-02ae8c74-9436dc7c-007b4d5d-4c770a30', 0, 1],
              ['99264275-213c3190-73251bdc-97ccfdb4-1f9656d9', 0, 1],
              ['40df6ac1-5ec86316-035ff3c1-07e5c8a8-f6cbd37c', 0, 1],
              ['08ff3a1a-c8fb57d9-4e24d9cb-2ed22b80-0ff7461e', 0, 1],
              ['6fe353dd-544ce7af-58ce22dd-ab67370c-873330fc', 0, 1],
              ['3ad70bbe-bc51faff-860461d2-44745ccf-0ebbbbc8', 0, 1],
              ['9058e01a-31a7d982-1691e575-a8607d94-29a9aaca', 0, 1],
              '...',
            ],
            Type: 'Volume',
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeriesIdPatient = os
  .route({
    method: 'GET',
    path: '/series/{id}/patient',
    tags: ['Series'],
    summary: 'Get parent patient',
    description:
      'Get detailed information about the parent patient of the DICOM series whose Orthanc identifier is provided in the URL',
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
            ID: '2f74083e-9b042648-10edac14-b26950f8-f82ec3a0',
            IsStable: true,
            LastUpdate: '20180414T091601',
            MainDicomTags: {
              PatientBirthDate: '19910101',
              PatientID: 'Vafk,T,6',
              PatientName: 'PHENIX',
              PatientSex: '',
            },
            Studies: ['49974143-ec23cb52-6b2a1c46-14d5daa0-0822ce1a'],
            Type: 'Patient',
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSeriesIdReconstruct = os
  .route({
    method: 'POST',
    path: '/series/{id}/reconstruct',
    tags: ['Series'],
    summary: 'Reconstruct tags & optionally files of series',
    description:
      'Reconstruct the main DICOM tags in DB of the series whose Orthanc identifier is provided in the URL. This is useful if child studies/series/instances have inconsistent values for higher-level tags, in order to force Orthanc to use the value from the resource of interest. Beware that this is a time-consuming operation, as all the children DICOM instances will be parsed again, and the Orthanc index will be updated accordingly.',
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

export const getSeriesIdSharedTags = os
  .route({
    method: 'GET',
    path: '/series/{id}/shared-tags',
    tags: ['Series'],
    summary: 'Get shared tags',
    description:
      'Extract the DICOM tags whose value is constant across all the child instances of the DICOM series whose Orthanc identifier is provided in the URL',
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
      v.description('JSON object containing the values of the DICOM tags'),
      v.metadata({
        examples: [
          {
            '0008,0005': { Name: 'SpecificCharacterSet', Type: 'String', Value: 'ISO_IR 100' },
            '0008,0008': {
              Name: 'ImageType',
              Type: 'String',
              Value: 'ORIGINAL\\PRIMARY\\LOCALIZER\\ES',
            },
            '0008,0012': { Name: 'InstanceCreationDate', Type: 'String', Value: '20050927' },
            '0008,0013': { Name: 'InstanceCreationTime', Type: 'String', Value: '155030.000000' },
            '0008,0016': {
              Name: 'SOPClassUID',
              Type: 'String',
              Value: '1.2.840.10008.5.1.4.1.1.2',
            },
            '{...}': '...',
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeriesIdStatistics = os
  .route({
    method: 'GET',
    path: '/series/{id}/statistics',
    tags: ['Series'],
    summary: 'Get series statistics',
    description: 'Get statistics about the given series',
  })
  .input(v.object({ id: v.string() }))
  .output(
    v.pipe(
      v.partial(
        v.object({
          CountInstances: v.pipe(
            v.number(),
            v.description('Number of child instances within this series'),
          ),
          DicomDiskSize: v.pipe(
            v.string(),
            v.description(
              'Size on the disk of the DICOM instances associated with the series, expressed in bytes',
            ),
          ),
          DicomDiskSizeMB: v.pipe(
            v.number(),
            v.description(
              'Size on the disk of the DICOM instances associated with the series, expressed in megabytes (MB)',
            ),
          ),
          DicomUncompressedSize: v.pipe(
            v.string(),
            v.description(
              'Size on the disk of the uncompressed DICOM instances associated with the series, expressed in bytes',
            ),
          ),
          DicomUncompressedSizeMB: v.pipe(
            v.number(),
            v.description(
              'Size on the disk of the uncompressed DICOM instances associated with the series, expressed in megabytes (MB)',
            ),
          ),
          DiskSize: v.pipe(
            v.string(),
            v.description(
              'Size of the series on the disk in bytes, expressed as a string for 64bit compatibility with JSON',
            ),
          ),
          DiskSizeMB: v.pipe(
            v.number(),
            v.description('Size of the series on the disk, expressed in megabytes (MB)'),
          ),
          UncompressedSize: v.pipe(
            v.string(),
            v.description(
              'Size of the series after decompression in bytes, expressed as a string for 64bit compatibility with JSON',
            ),
          ),
          UncompressedSizeMB: v.pipe(
            v.number(),
            v.description(
              'Size of the series after decompression, expressed in megabytes (MB). This is different from `DiskSizeMB` iff `StorageCompression` is `true`.',
            ),
          ),
        }),
      ),
      v.description(''),
      v.metadata({
        examples: [
          {
            CountInstances: 1,
            DicomDiskSize: '368852',
            DicomDiskSizeMB: 0,
            DicomUncompressedSize: '368852',
            DicomUncompressedSizeMB: 0,
            DiskSize: '381000',
            DiskSizeMB: 0,
            UncompressedSize: '381000',
            UncompressedSizeMB: 0,
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeriesIdStudy = os
  .route({
    method: 'GET',
    path: '/series/{id}/study',
    tags: ['Series'],
    summary: 'Get parent study',
    description:
      'Get detailed information about the parent study of the DICOM series whose Orthanc identifier is provided in the URL',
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
            ID: '49974143-ec23cb52-6b2a1c46-14d5daa0-0822ce1a',
            IsStable: true,
            LastUpdate: '20180414T091601',
            MainDicomTags: {
              AccessionNumber: 'A10011234814',
              InstitutionName: 'HUG',
              ReferringPhysicianName: 'CHIR-PED^CHIR-PE',
              RequestedProcedureDescription: 'CT2 TÊTE, FACE, SINUS',
              RequestingPhysician: 'KOHLER^Romain',
              StudyDate: '20050927',
              StudyDescription: 'CT2 tête, face, sinus',
              StudyID: '1361',
              StudyInstanceUID: '2.16.840.1.113669.632.20.1211.10000098591',
              StudyTime: '154952.000000',
            },
            ParentPatient: '2f74083e-9b042648-10edac14-b26950f8-f82ec3a0',
            PatientMainDicomTags: {
              PatientBirthDate: '19910101',
              PatientID: 'Vafk,T,6',
              PatientName: 'PHENIX',
              PatientSex: '',
            },
            Series: [
              '37836232-d13a2350-fa1dedc5-962b31aa-010f8e52',
              '7696013f-4c89c563-2b071693-5d1f97f6-f8ab232d',
              '17cc7e52-4f1a3e4d-9182f727-56e9cc71-c037892f',
            ],
            Type: 'Study',
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
