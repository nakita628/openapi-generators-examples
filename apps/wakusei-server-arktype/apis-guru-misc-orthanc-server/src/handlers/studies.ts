import { os } from '@orpc/server'
import { type } from 'arktype'

export const getStudies = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStudiesId = os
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
  .output(type('unknown').describe('Information about the DICOM study'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStudiesId = os
  .route({
    method: 'DELETE',
    path: '/studies/{id}',
    tags: ['Studies'],
    summary: 'Delete some study',
    description: 'Delete the DICOM study whose Orthanc identifier is provided in the URL',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStudiesIdAnonymize = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStudiesIdArchive = os
  .route({
    method: 'GET',
    path: '/studies/{id}/archive',
    tags: ['Studies'],
    summary: 'Create ZIP archive',
    description:
      'Synchronously create a ZIP archive containing the DICOM study whose Orthanc identifier is provided in the URL. This flavor is synchronous, which might *not* be desirable to archive large amount of data, as it might lead to network timeouts. Prefer the asynchronous version using `POST` method.',
  })
  .input(type({ id: type('string'), 'filename?': type('string'), 'transcode?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStudiesIdArchive = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStudiesIdAttachments = os
  .route({
    method: 'GET',
    path: '/studies/{id}/attachments',
    tags: ['Studies'],
    summary: 'List attachments',
    description: 'Get the list of attachments that are associated with the given study',
  })
  .input(type({ id: type('string'), 'full?': type('string') }))
  .output(type('unknown').describe('JSON array containing the names of the attachments'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStudiesIdAttachmentsName = os
  .route({
    method: 'GET',
    path: '/studies/{id}/attachments/{name}',
    tags: ['Other'],
    summary: 'List operations on attachments',
    description:
      'Get the list of the operations that are available for attachments associated with the given study',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .output(type('unknown').describe('List of the available operations'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStudiesIdAttachmentsName = os
  .route({
    method: 'PUT',
    path: '/studies/{id}/attachments/{name}',
    tags: ['Studies'],
    summary: 'Set attachment',
    description:
      'Attach a file to the given DICOM study. This call will fail if trying to modify a system attachment (i.e. whose index is < 1024).',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .output(type('unknown').describe('Empty JSON object in the case of a success'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStudiesIdAttachmentsName = os
  .route({
    method: 'DELETE',
    path: '/studies/{id}/attachments/{name}',
    tags: ['Studies'],
    summary: 'Delete attachment',
    description:
      'Delete an attachment associated with the given DICOM study. This call will fail if trying to delete a system attachment (i.e. whose index is < 1024).',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStudiesIdAttachmentsNameCompress = os
  .route({
    method: 'POST',
    path: '/studies/{id}/attachments/{name}/compress',
    tags: ['Studies'],
    summary: 'Compress attachment',
    description: 'Change the compression scheme that is used to store an attachment.',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStudiesIdAttachmentsNameCompressedData = os
  .route({
    method: 'GET',
    path: '/studies/{id}/attachments/{name}/compressed-data',
    tags: ['Studies'],
    summary: 'Get attachment (no decompression)',
    description:
      'Get the (binary) content of one attachment associated with the given study. The attachment will not be decompressed if `StorageCompression` is `true`.',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStudiesIdAttachmentsNameCompressedMd5 = os
  .route({
    method: 'GET',
    path: '/studies/{id}/attachments/{name}/compressed-md5',
    tags: ['Studies'],
    summary: 'Get MD5 of attachment on disk',
    description:
      'Get the MD5 hash of one attachment associated with the given study, as stored on the disk. This is different from `.../md5` iff `EnableStorage` is `true`.',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStudiesIdAttachmentsNameCompressedSize = os
  .route({
    method: 'GET',
    path: '/studies/{id}/attachments/{name}/compressed-size',
    tags: ['Studies'],
    summary: 'Get size of attachment on disk',
    description:
      'Get the size of one attachment associated with the given study, as stored on the disk. This is different from `.../size` iff `EnableStorage` is `true`.',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStudiesIdAttachmentsNameData = os
  .route({
    method: 'GET',
    path: '/studies/{id}/attachments/{name}/data',
    tags: ['Studies'],
    summary: 'Get attachment',
    description: 'Get the (binary) content of one attachment associated with the given study',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStudiesIdAttachmentsNameInfo = os
  .route({
    method: 'GET',
    path: '/studies/{id}/attachments/{name}/info',
    tags: ['Studies'],
    summary: 'Get info about the attachment',
    description: 'Get all the information about the attachment associated with the given study',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .output(type('unknown').describe('JSON object containing the information about the attachment'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStudiesIdAttachmentsNameIsCompressed = os
  .route({
    method: 'GET',
    path: '/studies/{id}/attachments/{name}/is-compressed',
    tags: ['Studies'],
    summary: 'Is attachment compressed?',
    description: 'Test whether the attachment has been stored as a compressed file on the disk.',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStudiesIdAttachmentsNameMd5 = os
  .route({
    method: 'GET',
    path: '/studies/{id}/attachments/{name}/md5',
    tags: ['Studies'],
    summary: 'Get MD5 of attachment',
    description: 'Get the MD5 hash of one attachment associated with the given study',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStudiesIdAttachmentsNameSize = os
  .route({
    method: 'GET',
    path: '/studies/{id}/attachments/{name}/size',
    tags: ['Studies'],
    summary: 'Get size of attachment',
    description: 'Get the size of one attachment associated with the given study',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStudiesIdAttachmentsNameUncompress = os
  .route({
    method: 'POST',
    path: '/studies/{id}/attachments/{name}/uncompress',
    tags: ['Studies'],
    summary: 'Uncompress attachment',
    description: 'Change the compression scheme that is used to store an attachment.',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStudiesIdAttachmentsNameVerifyMd5 = os
  .route({
    method: 'POST',
    path: '/studies/{id}/attachments/{name}/verify-md5',
    tags: ['Studies'],
    summary: 'Verify attachment',
    description: 'Verify that the attachment is not corrupted, by validating its MD5 hash',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .output(type('unknown').describe('On success, a valid JSON object is returned'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStudiesIdInstances = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStudiesIdInstancesTags = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStudiesIdMedia = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStudiesIdMedia = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStudiesIdMerge = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStudiesIdMetadata = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStudiesIdMetadataName = os
  .route({
    method: 'GET',
    path: '/studies/{id}/metadata/{name}',
    tags: ['Studies'],
    summary: 'Get metadata',
    description: 'Get the value of a metadata that is associated with the given study',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStudiesIdMetadataName = os
  .route({
    method: 'PUT',
    path: '/studies/{id}/metadata/{name}',
    tags: ['Studies'],
    summary: 'Set metadata',
    description:
      'Set the value of some metadata in the given DICOM study. This call will fail if trying to modify a system metadata (i.e. whose index is < 1024).',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStudiesIdMetadataName = os
  .route({
    method: 'DELETE',
    path: '/studies/{id}/metadata/{name}',
    tags: ['Studies'],
    summary: 'Delete metadata',
    description:
      'Delete some metadata associated with the given DICOM study. This call will fail if trying to delete a system metadata (i.e. whose index is < 1024).',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStudiesIdModify = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStudiesIdModule = os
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
  .output(type('unknown').describe('Information about the DICOM study'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStudiesIdModulePatient = os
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
  .output(type('unknown').describe('Information about the DICOM study'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStudiesIdPatient = os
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
  .output(type('unknown').describe('Information about the parent DICOM patient'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStudiesIdReconstruct = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStudiesIdSeries = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStudiesIdSharedTags = os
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
  .output(type('unknown').describe('JSON object containing the values of the DICOM tags'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStudiesIdSplit = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStudiesIdStatistics = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
