import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSeries = os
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
  .output(type('unknown').describe('Information about the DICOM series'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSeriesId = os
  .route({
    method: 'DELETE',
    path: '/series/{id}',
    tags: ['Series'],
    summary: 'Delete some series',
    description: 'Delete the DICOM series whose Orthanc identifier is provided in the URL',
  })
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string'), 'filename?': type('string'), 'transcode?': type('string') }))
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
  .input(type({ id: type('string'), 'full?': type('string') }))
  .output(type('unknown').describe('JSON array containing the names of the attachments'))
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
  .input(type({ id: type('string'), name: type('string') }))
  .output(type('unknown').describe('List of the available operations'))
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
  .input(type({ id: type('string'), name: type('string') }))
  .output(type('unknown').describe('Empty JSON object in the case of a success'))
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
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSeriesIdAttachmentsNameCompress = os
  .route({
    method: 'POST',
    path: '/series/{id}/attachments/{name}/compress',
    tags: ['Series'],
    summary: 'Compress attachment',
    description: 'Change the compression scheme that is used to store an attachment.',
  })
  .input(type({ id: type('string'), name: type('string') }))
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
  .input(type({ id: type('string'), name: type('string') }))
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
  .input(type({ id: type('string'), name: type('string') }))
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
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeriesIdAttachmentsNameData = os
  .route({
    method: 'GET',
    path: '/series/{id}/attachments/{name}/data',
    tags: ['Series'],
    summary: 'Get attachment',
    description: 'Get the (binary) content of one attachment associated with the given series',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeriesIdAttachmentsNameInfo = os
  .route({
    method: 'GET',
    path: '/series/{id}/attachments/{name}/info',
    tags: ['Series'],
    summary: 'Get info about the attachment',
    description: 'Get all the information about the attachment associated with the given series',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .output(type('unknown').describe('JSON object containing the information about the attachment'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeriesIdAttachmentsNameIsCompressed = os
  .route({
    method: 'GET',
    path: '/series/{id}/attachments/{name}/is-compressed',
    tags: ['Series'],
    summary: 'Is attachment compressed?',
    description: 'Test whether the attachment has been stored as a compressed file on the disk.',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeriesIdAttachmentsNameMd5 = os
  .route({
    method: 'GET',
    path: '/series/{id}/attachments/{name}/md5',
    tags: ['Series'],
    summary: 'Get MD5 of attachment',
    description: 'Get the MD5 hash of one attachment associated with the given series',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeriesIdAttachmentsNameSize = os
  .route({
    method: 'GET',
    path: '/series/{id}/attachments/{name}/size',
    tags: ['Series'],
    summary: 'Get size of attachment',
    description: 'Get the size of one attachment associated with the given series',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSeriesIdAttachmentsNameUncompress = os
  .route({
    method: 'POST',
    path: '/series/{id}/attachments/{name}/uncompress',
    tags: ['Series'],
    summary: 'Uncompress attachment',
    description: 'Change the compression scheme that is used to store an attachment.',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSeriesIdAttachmentsNameVerifyMd5 = os
  .route({
    method: 'POST',
    path: '/series/{id}/attachments/{name}/verify-md5',
    tags: ['Series'],
    summary: 'Verify attachment',
    description: 'Verify that the attachment is not corrupted, by validating its MD5 hash',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .output(type('unknown').describe('On success, a valid JSON object is returned'))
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
    type({
      id: type('string'),
      'extended?': type('string'),
      'filename?': type('string'),
      'transcode?': type('string'),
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
  .input(type({ id: type('string'), 'expand?': type('string') }))
  .output(
    type('unknown').describe(
      'JSON array containing the names of the available metadata, or JSON associative array mapping metadata to their values (if `expand` argument is provided)',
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
  .input(type({ id: type('string'), name: type('string') }))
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
  .input(type({ id: type('string'), name: type('string') }))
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
  .input(type({ id: type('string'), name: type('string') }))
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
  .output(type('unknown').describe('Information about the DICOM series'))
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
    type({
      id: type('string'),
      'ReconstructFiles?': type('boolean').describe(
        "Also reconstruct the files of the resources (e.g: apply IngestTranscoding, StorageCompression). 'false' by default. (New in Orthanc 1.11.0)",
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
  .output(type('unknown').describe('JSON object containing the values of the DICOM tags'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeriesIdStatistics = os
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
