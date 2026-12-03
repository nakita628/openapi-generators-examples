import { os } from '@orpc/server'
import * as v from 'valibot'

export const getPatients = os
  .route({
    method: 'GET',
    path: '/patients',
    tags: ['Patients'],
    summary: 'List the available patients',
    description: 'List the Orthanc identifiers of all the available DICOM patients',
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
        'JSON array containing either the Orthanc identifiers, or detailed information about the reported patients (if `expand` argument is provided)',
      ),
      v.metadata({
        examples: [
          [
            '0946fcb6-cf12ab43-bad958c1-bf057ad5-0fc6f54c',
            'da39a3ee-5e6b4b0d-3255bfef-95601890-afd80709',
          ],
        ],
      }),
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
      v.description('Information about the DICOM patient'),
      v.metadata({
        examples: [
          {
            ID: '46e6332c-677825b6-202fcf7c-f787bc5f-7b07c382',
            IsStable: true,
            LastUpdate: '20180414T091542',
            MainDicomTags: { PatientID: 'SOtNwu', PatientName: 'INCISIX' },
            Studies: ['e98b9ac7-dd31ac40-ff046cb2-f0400d30-12f81d85'],
            Type: 'Patient',
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePatientsId = os
  .route({
    method: 'DELETE',
    path: '/patients/{id}',
    tags: ['Patients'],
    summary: 'Delete some patient',
    description: 'Delete the DICOM patient whose Orthanc identifier is provided in the URL',
  })
  .input(v.object({ id: v.string() }))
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

export const getPatientsIdArchive = os
  .route({
    method: 'GET',
    path: '/patients/{id}/archive',
    tags: ['Patients'],
    summary: 'Create ZIP archive',
    description:
      'Synchronously create a ZIP archive containing the DICOM patient whose Orthanc identifier is provided in the URL. This flavor is synchronous, which might *not* be desirable to archive large amount of data, as it might lead to network timeouts. Prefer the asynchronous version using `POST` method.',
  })
  .input(
    v.object({
      id: v.string(),
      filename: v.optional(v.string()),
      transcode: v.optional(v.string()),
    }),
  )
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

export const getPatientsIdAttachments = os
  .route({
    method: 'GET',
    path: '/patients/{id}/attachments',
    tags: ['Patients'],
    summary: 'List attachments',
    description: 'Get the list of attachments that are associated with the given patient',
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

export const getPatientsIdAttachmentsName = os
  .route({
    method: 'GET',
    path: '/patients/{id}/attachments/{name}',
    tags: ['Other'],
    summary: 'List operations on attachments',
    description:
      'Get the list of the operations that are available for attachments associated with the given patient',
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

export const putPatientsIdAttachmentsName = os
  .route({
    method: 'PUT',
    path: '/patients/{id}/attachments/{name}',
    tags: ['Patients'],
    summary: 'Set attachment',
    description:
      'Attach a file to the given DICOM patient. This call will fail if trying to modify a system attachment (i.e. whose index is < 1024).',
  })
  .input(v.object({ id: v.string(), name: v.string() }))
  .output(v.pipe(v.any(), v.description('Empty JSON object in the case of a success')))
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
  .input(v.object({ id: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPatientsIdAttachmentsNameCompress = os
  .route({
    method: 'POST',
    path: '/patients/{id}/attachments/{name}/compress',
    tags: ['Patients'],
    summary: 'Compress attachment',
    description: 'Change the compression scheme that is used to store an attachment.',
  })
  .input(v.object({ id: v.string(), name: v.string() }))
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
  .input(v.object({ id: v.string(), name: v.string() }))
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
  .input(v.object({ id: v.string(), name: v.string() }))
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
  .input(v.object({ id: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPatientsIdAttachmentsNameData = os
  .route({
    method: 'GET',
    path: '/patients/{id}/attachments/{name}/data',
    tags: ['Patients'],
    summary: 'Get attachment',
    description: 'Get the (binary) content of one attachment associated with the given patient',
  })
  .input(v.object({ id: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPatientsIdAttachmentsNameInfo = os
  .route({
    method: 'GET',
    path: '/patients/{id}/attachments/{name}/info',
    tags: ['Patients'],
    summary: 'Get info about the attachment',
    description: 'Get all the information about the attachment associated with the given patient',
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

export const getPatientsIdAttachmentsNameIsCompressed = os
  .route({
    method: 'GET',
    path: '/patients/{id}/attachments/{name}/is-compressed',
    tags: ['Patients'],
    summary: 'Is attachment compressed?',
    description: 'Test whether the attachment has been stored as a compressed file on the disk.',
  })
  .input(v.object({ id: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPatientsIdAttachmentsNameMd5 = os
  .route({
    method: 'GET',
    path: '/patients/{id}/attachments/{name}/md5',
    tags: ['Patients'],
    summary: 'Get MD5 of attachment',
    description: 'Get the MD5 hash of one attachment associated with the given patient',
  })
  .input(v.object({ id: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPatientsIdAttachmentsNameSize = os
  .route({
    method: 'GET',
    path: '/patients/{id}/attachments/{name}/size',
    tags: ['Patients'],
    summary: 'Get size of attachment',
    description: 'Get the size of one attachment associated with the given patient',
  })
  .input(v.object({ id: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPatientsIdAttachmentsNameUncompress = os
  .route({
    method: 'POST',
    path: '/patients/{id}/attachments/{name}/uncompress',
    tags: ['Patients'],
    summary: 'Uncompress attachment',
    description: 'Change the compression scheme that is used to store an attachment.',
  })
  .input(v.object({ id: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPatientsIdAttachmentsNameVerifyMd5 = os
  .route({
    method: 'POST',
    path: '/patients/{id}/attachments/{name}/verify-md5',
    tags: ['Patients'],
    summary: 'Verify attachment',
    description: 'Verify that the attachment is not corrupted, by validating its MD5 hash',
  })
  .input(v.object({ id: v.string(), name: v.string() }))
  .output(v.pipe(v.any(), v.description('On success, a valid JSON object is returned')))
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
              FileSize: 526866,
              FileUuid: 'c14b2b87-53e2-420b-baf9-020cae34fedf',
              ID: 'e3dfd688-80e4743a-29c45f90-371ec4a4-04d18ae5',
              IndexInSeries: 137,
              MainDicomTags: {
                AcquisitionNumber: '3',
                ImagePositionPatient: '-96.3193359375\\-249.3193359375\\62',
                InstanceNumber: '137',
                SOPInstanceUID: '1.3.12.2.1107.5.1.4.54693.30000006053107175587500014881',
              },
              '{...}': '...',
            },
            {
              FileSize: 526870,
              FileUuid: '27cdb02f-500f-4b37-9ca1-058d8d4f649a',
              ID: '4fecddf1-518346e4-4f30176b-c453b3d8-65899230',
              IndexInSeries: 114,
              MainDicomTags: {
                AcquisitionNumber: '3',
                ImagePositionPatient: '-96.3193359375\\-249.3193359375\\73.5',
                InstanceNumber: '114',
                SOPInstanceUID: '1.3.12.2.1107.5.1.4.54693.30000006053107175587500014858',
              },
              '{...}': '...',
            },
            {
              FileSize: 526868,
              FileUuid: '5a6334a8-e050-47e5-8832-531ee62aa9a7',
              ID: 'c9a55bc1-9e98ba4b-bc455dc3-24c4c525-1b171b6c',
              IndexInSeries: 66,
              MainDicomTags: {
                AcquisitionNumber: '3',
                ImagePositionPatient: '-96.3193359375\\-249.3193359375\\97.5',
                InstanceNumber: '66',
                SOPInstanceUID: '1.3.12.2.1107.5.1.4.54693.30000006053107175587500014810',
              },
              '{...}': '...',
            },
            {
              FileSize: 526866,
              FileUuid: 'e6c09e08-8284-4416-a90f-67a7dc9f68f0',
              ID: '135cca6f-4c099fdd-afc99251-f58a819b-5a0222eb',
              IndexInSeries: 161,
              MainDicomTags: {
                AcquisitionNumber: '3',
                ImagePositionPatient: '-96.3193359375\\-249.3193359375\\50',
                InstanceNumber: '161',
                SOPInstanceUID: '1.3.12.2.1107.5.1.4.54693.30000006053107175587500014905',
              },
              '{...}': '...',
            },
            {
              FileSize: 526866,
              FileUuid: '9eb33412-d1e9-4bb0-879b-5501db81d574',
              ID: '719d58b1-2a259486-7cc5919d-68a2bd30-da2cd290',
              IndexInSeries: 61,
              MainDicomTags: {
                AcquisitionNumber: '3',
                ImagePositionPatient: '-96.3193359375\\-249.3193359375\\100',
                InstanceNumber: '61',
                SOPInstanceUID: '1.3.12.2.1107.5.1.4.54693.30000006053107175587500014805',
              },
              '{...}': '...',
            },
            '...',
          ],
        ],
      }),
    ),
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
            '011ead8d-f2508edd-da315604-80b002df-e678b796': {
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
                Value: '1.3.12.2.1107.5.1.4.54693.30000006053107175587500014840',
              },
              '0008,0020': { Name: 'StudyDate', Type: 'String', Value: '20060531' },
              '{...}': '...',
            },
            '01252811-30d1c47b-a8c03da5-73177742-48495192': {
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
                Value: '1.3.12.2.1107.5.1.4.54693.30000006053107175587500014790',
              },
              '0008,0020': { Name: 'StudyDate', Type: 'String', Value: '20060531' },
              '{...}': '...',
            },
            '04a30982-835a4b0a-3082b997-060f01f5-071a0f8d': {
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
                Value: '1.3.12.2.1107.5.1.4.54693.30000006053107175587500014760',
              },
              '0008,0020': { Name: 'StudyDate', Type: 'String', Value: '20060531' },
              '{...}': '...',
            },
            '04efd8b9-2ae1f3db-deb0f226-e3267002-6cd8fa3c': {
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
                Value: '1.3.12.2.1107.5.1.4.54693.30000006053107175587500014832',
              },
              '0008,0020': { Name: 'StudyDate', Type: 'String', Value: '20060531' },
              '{...}': '...',
            },
            '0df992f4-0a841d5c-aeb8cdda-9c1a0573-dbd49c3f': {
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
                Value: '1.3.12.2.1107.5.1.4.54693.30000006053107175587500014882',
              },
              '0008,0020': { Name: 'StudyDate', Type: 'String', Value: '20060531' },
              '{...}': '...',
            },
            '{...}': '...',
          },
        ],
      }),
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
    v.object({
      id: v.string(),
      extended: v.optional(v.string()),
      filename: v.optional(v.string()),
      transcode: v.optional(v.string()),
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

export const getPatientsIdMetadata = os
  .route({
    method: 'GET',
    path: '/patients/{id}/metadata',
    tags: ['Patients'],
    summary: 'List metadata',
    description: 'Get the list of metadata that are associated with the given patient',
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

export const getPatientsIdMetadataName = os
  .route({
    method: 'GET',
    path: '/patients/{id}/metadata/{name}',
    tags: ['Patients'],
    summary: 'Get metadata',
    description: 'Get the value of a metadata that is associated with the given patient',
  })
  .input(v.object({ id: v.string(), name: v.string() }))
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
  .input(v.object({ id: v.string(), name: v.string() }))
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
  .input(v.object({ id: v.string(), name: v.string() }))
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
      v.description('Information about the DICOM patient'),
      v.metadata({
        examples: [
          {
            '0010,0010': { Name: 'PatientName', Type: 'String', Value: 'INCISIX' },
            '0010,0020': { Name: 'PatientID', Type: 'String', Value: 'SOtNwu' },
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPatientsIdProtected = os
  .route({
    method: 'GET',
    path: '/patients/{id}/protected',
    tags: ['Patients'],
    summary: 'Is the patient protected against recycling?',
    description: 'Is the patient protected against recycling?',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPatientsIdProtected = os
  .route({
    method: 'PUT',
    path: '/patients/{id}/protected',
    tags: ['Patients'],
    summary: 'Protect one patient against recycling',
    description: 'Check out configuration options `MaximumStorageSize` and `MaximumPatientCount`',
  })
  .input(v.object({ id: v.string() }))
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
      v.description('JSON array containing information about the child DICOM series'),
      v.metadata({
        examples: [
          [
            {
              ExpectedNumberOfInstances: null,
              ID: '52cc572c-3ee31930-c4b6d5e7-16c786dc-97bc209b',
              Instances: [
                'e3dfd688-80e4743a-29c45f90-371ec4a4-04d18ae5',
                '4fecddf1-518346e4-4f30176b-c453b3d8-65899230',
                'c9a55bc1-9e98ba4b-bc455dc3-24c4c525-1b171b6c',
                '135cca6f-4c099fdd-afc99251-f58a819b-5a0222eb',
                '719d58b1-2a259486-7cc5919d-68a2bd30-da2cd290',
                '...',
              ],
              IsStable: true,
              LastUpdate: '20180414T091542',
              '{...}': '...',
            },
          ],
        ],
      }),
    ),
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
              Value: 'ORIGINAL\\PRIMARY\\AXIAL\\CT_SOM5 SPI',
            },
            '0008,0016': {
              Name: 'SOPClassUID',
              Type: 'String',
              Value: '1.2.840.10008.5.1.4.1.1.2',
            },
            '0008,0020': { Name: 'StudyDate', Type: 'String', Value: '20060531' },
            '0008,0021': { Name: 'SeriesDate', Type: 'String', Value: '20060531' },
            '{...}': '...',
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPatientsIdStatistics = os
  .route({
    method: 'GET',
    path: '/patients/{id}/statistics',
    tags: ['Patients'],
    summary: 'Get patient statistics',
    description: 'Get statistics about the given patient',
  })
  .input(v.object({ id: v.string() }))
  .output(
    v.pipe(
      v.partial(
        v.object({
          CountInstances: v.pipe(
            v.number(),
            v.description('Number of child instances within this patient'),
          ),
          CountSeries: v.pipe(
            v.number(),
            v.description('Number of child series within this patient'),
          ),
          CountStudies: v.pipe(
            v.number(),
            v.description('Number of child studies within this patient'),
          ),
          DicomDiskSize: v.pipe(
            v.string(),
            v.description(
              'Size on the disk of the DICOM instances associated with the patient, expressed in bytes',
            ),
          ),
          DicomDiskSizeMB: v.pipe(
            v.number(),
            v.description(
              'Size on the disk of the DICOM instances associated with the patient, expressed in megabytes (MB)',
            ),
          ),
          DicomUncompressedSize: v.pipe(
            v.string(),
            v.description(
              'Size on the disk of the uncompressed DICOM instances associated with the patient, expressed in bytes',
            ),
          ),
          DicomUncompressedSizeMB: v.pipe(
            v.number(),
            v.description(
              'Size on the disk of the uncompressed DICOM instances associated with the patient, expressed in megabytes (MB)',
            ),
          ),
          DiskSize: v.pipe(
            v.string(),
            v.description(
              'Size of the patient on the disk in bytes, expressed as a string for 64bit compatibility with JSON',
            ),
          ),
          DiskSizeMB: v.pipe(
            v.number(),
            v.description('Size of the patient on the disk, expressed in megabytes (MB)'),
          ),
          UncompressedSize: v.pipe(
            v.string(),
            v.description(
              'Size of the patient after decompression in bytes, expressed as a string for 64bit compatibility with JSON',
            ),
          ),
          UncompressedSizeMB: v.pipe(
            v.number(),
            v.description(
              'Size of the patient after decompression, expressed in megabytes (MB). This is different from `DiskSizeMB` iff `StorageCompression` is `true`.',
            ),
          ),
        }),
      ),
      v.description(''),
      v.metadata({
        examples: [
          {
            CountInstances: 166,
            CountSeries: 1,
            CountStudies: 1,
            DicomDiskSize: '87460012',
            DicomDiskSizeMB: 83,
            DicomUncompressedSize: '87460012',
            DicomUncompressedSizeMB: 83,
            DiskSize: '89640436',
            DiskSizeMB: 85,
            UncompressedSize: '89640436',
            UncompressedSizeMB: 85,
          },
        ],
      }),
    ),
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
      v.description('JSON array containing information about the child DICOM studies'),
      v.metadata({
        examples: [
          [
            {
              ID: 'e98b9ac7-dd31ac40-ff046cb2-f0400d30-12f81d85',
              IsStable: true,
              LastUpdate: '20180414T091542',
              MainDicomTags: {
                AccessionNumber: '0',
                InstitutionName: 'dPJ',
                ReferringPhysicianName: 'YzTEkpkak0p0Tk5',
                RequestedProcedureDescription: 'CT2 tête, face, sinus',
                StudyDate: '20060531',
                '{...}': '...',
              },
              ParentPatient: '46e6332c-677825b6-202fcf7c-f787bc5f-7b07c382',
              '{...}': '...',
            },
          ],
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
