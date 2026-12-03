import { os } from '@orpc/server'
import { type } from 'arktype'

export const getPatients = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPatientsId = os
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
  .output(type('unknown').describe('Information about the DICOM patient'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePatientsId = os
  .route({
    method: 'DELETE',
    path: '/patients/{id}',
    tags: ['Patients'],
    summary: 'Delete some patient',
    description: 'Delete the DICOM patient whose Orthanc identifier is provided in the URL',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPatientsIdAnonymize = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPatientsIdArchive = os
  .route({
    method: 'GET',
    path: '/patients/{id}/archive',
    tags: ['Patients'],
    summary: 'Create ZIP archive',
    description:
      'Synchronously create a ZIP archive containing the DICOM patient whose Orthanc identifier is provided in the URL. This flavor is synchronous, which might *not* be desirable to archive large amount of data, as it might lead to network timeouts. Prefer the asynchronous version using `POST` method.',
  })
  .input(type({ id: type('string'), 'filename?': type('string'), 'transcode?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPatientsIdArchive = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPatientsIdAttachments = os
  .route({
    method: 'GET',
    path: '/patients/{id}/attachments',
    tags: ['Patients'],
    summary: 'List attachments',
    description: 'Get the list of attachments that are associated with the given patient',
  })
  .input(type({ id: type('string'), 'full?': type('string') }))
  .output(type('unknown').describe('JSON array containing the names of the attachments'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPatientsIdAttachmentsName = os
  .route({
    method: 'GET',
    path: '/patients/{id}/attachments/{name}',
    tags: ['Other'],
    summary: 'List operations on attachments',
    description:
      'Get the list of the operations that are available for attachments associated with the given patient',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .output(type('unknown').describe('List of the available operations'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPatientsIdAttachmentsName = os
  .route({
    method: 'PUT',
    path: '/patients/{id}/attachments/{name}',
    tags: ['Patients'],
    summary: 'Set attachment',
    description:
      'Attach a file to the given DICOM patient. This call will fail if trying to modify a system attachment (i.e. whose index is < 1024).',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .output(type('unknown').describe('Empty JSON object in the case of a success'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePatientsIdAttachmentsName = os
  .route({
    method: 'DELETE',
    path: '/patients/{id}/attachments/{name}',
    tags: ['Patients'],
    summary: 'Delete attachment',
    description:
      'Delete an attachment associated with the given DICOM patient. This call will fail if trying to delete a system attachment (i.e. whose index is < 1024).',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPatientsIdAttachmentsNameCompress = os
  .route({
    method: 'POST',
    path: '/patients/{id}/attachments/{name}/compress',
    tags: ['Patients'],
    summary: 'Compress attachment',
    description: 'Change the compression scheme that is used to store an attachment.',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPatientsIdAttachmentsNameCompressedData = os
  .route({
    method: 'GET',
    path: '/patients/{id}/attachments/{name}/compressed-data',
    tags: ['Patients'],
    summary: 'Get attachment (no decompression)',
    description:
      'Get the (binary) content of one attachment associated with the given patient. The attachment will not be decompressed if `StorageCompression` is `true`.',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPatientsIdAttachmentsNameCompressedMd5 = os
  .route({
    method: 'GET',
    path: '/patients/{id}/attachments/{name}/compressed-md5',
    tags: ['Patients'],
    summary: 'Get MD5 of attachment on disk',
    description:
      'Get the MD5 hash of one attachment associated with the given patient, as stored on the disk. This is different from `.../md5` iff `EnableStorage` is `true`.',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPatientsIdAttachmentsNameCompressedSize = os
  .route({
    method: 'GET',
    path: '/patients/{id}/attachments/{name}/compressed-size',
    tags: ['Patients'],
    summary: 'Get size of attachment on disk',
    description:
      'Get the size of one attachment associated with the given patient, as stored on the disk. This is different from `.../size` iff `EnableStorage` is `true`.',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPatientsIdAttachmentsNameData = os
  .route({
    method: 'GET',
    path: '/patients/{id}/attachments/{name}/data',
    tags: ['Patients'],
    summary: 'Get attachment',
    description: 'Get the (binary) content of one attachment associated with the given patient',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPatientsIdAttachmentsNameInfo = os
  .route({
    method: 'GET',
    path: '/patients/{id}/attachments/{name}/info',
    tags: ['Patients'],
    summary: 'Get info about the attachment',
    description: 'Get all the information about the attachment associated with the given patient',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .output(type('unknown').describe('JSON object containing the information about the attachment'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPatientsIdAttachmentsNameIsCompressed = os
  .route({
    method: 'GET',
    path: '/patients/{id}/attachments/{name}/is-compressed',
    tags: ['Patients'],
    summary: 'Is attachment compressed?',
    description: 'Test whether the attachment has been stored as a compressed file on the disk.',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPatientsIdAttachmentsNameMd5 = os
  .route({
    method: 'GET',
    path: '/patients/{id}/attachments/{name}/md5',
    tags: ['Patients'],
    summary: 'Get MD5 of attachment',
    description: 'Get the MD5 hash of one attachment associated with the given patient',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPatientsIdAttachmentsNameSize = os
  .route({
    method: 'GET',
    path: '/patients/{id}/attachments/{name}/size',
    tags: ['Patients'],
    summary: 'Get size of attachment',
    description: 'Get the size of one attachment associated with the given patient',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPatientsIdAttachmentsNameUncompress = os
  .route({
    method: 'POST',
    path: '/patients/{id}/attachments/{name}/uncompress',
    tags: ['Patients'],
    summary: 'Uncompress attachment',
    description: 'Change the compression scheme that is used to store an attachment.',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPatientsIdAttachmentsNameVerifyMd5 = os
  .route({
    method: 'POST',
    path: '/patients/{id}/attachments/{name}/verify-md5',
    tags: ['Patients'],
    summary: 'Verify attachment',
    description: 'Verify that the attachment is not corrupted, by validating its MD5 hash',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .output(type('unknown').describe('On success, a valid JSON object is returned'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPatientsIdInstances = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPatientsIdInstancesTags = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPatientsIdMedia = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPatientsIdMedia = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPatientsIdMetadata = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPatientsIdMetadataName = os
  .route({
    method: 'GET',
    path: '/patients/{id}/metadata/{name}',
    tags: ['Patients'],
    summary: 'Get metadata',
    description: 'Get the value of a metadata that is associated with the given patient',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPatientsIdMetadataName = os
  .route({
    method: 'PUT',
    path: '/patients/{id}/metadata/{name}',
    tags: ['Patients'],
    summary: 'Set metadata',
    description:
      'Set the value of some metadata in the given DICOM patient. This call will fail if trying to modify a system metadata (i.e. whose index is < 1024).',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePatientsIdMetadataName = os
  .route({
    method: 'DELETE',
    path: '/patients/{id}/metadata/{name}',
    tags: ['Patients'],
    summary: 'Delete metadata',
    description:
      'Delete some metadata associated with the given DICOM patient. This call will fail if trying to delete a system metadata (i.e. whose index is < 1024).',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPatientsIdModify = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPatientsIdModule = os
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
  .output(type('unknown').describe('Information about the DICOM patient'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPatientsIdProtected = os
  .route({
    method: 'GET',
    path: '/patients/{id}/protected',
    tags: ['Patients'],
    summary: 'Is the patient protected against recycling?',
    description: 'Is the patient protected against recycling?',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPatientsIdProtected = os
  .route({
    method: 'PUT',
    path: '/patients/{id}/protected',
    tags: ['Patients'],
    summary: 'Protect one patient against recycling',
    description: 'Check out configuration options `MaximumStorageSize` and `MaximumPatientCount`',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPatientsIdReconstruct = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPatientsIdSeries = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPatientsIdSharedTags = os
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
  .output(type('unknown').describe('JSON object containing the values of the DICOM tags'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPatientsIdStatistics = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPatientsIdStudies = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
