import { os } from '@orpc/server'
import * as v from 'valibot'

export const getModalities = os
  .route({
    method: 'GET',
    path: '/modalities',
    tags: ['Networking'],
    summary: 'List DICOM modalities',
    description:
      'List all the DICOM modalities that are known to Orthanc. This corresponds either to the content of the `DicomModalities` configuration option, or to the information stored in the database if `DicomModalitiesInDatabase` is `true`.',
  })
  .input(v.object({ expand: v.optional(v.string()) }))
  .output(
    v.pipe(
      v.any(),
      v.description(
        'JSON array containing either the identifiers of the modalities, or detailed information about the modalities (if `expand` argument is provided)',
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getModalitiesId = os
  .route({
    method: 'GET',
    path: '/modalities/{id}',
    tags: ['Networking'],
    summary: 'List operations on modality',
    description: 'List the operations that are available for a DICOM modality.',
  })
  .input(v.object({ id: v.string() }))
  .output(v.pipe(v.any(), v.description('List of the available operations')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putModalitiesId = os
  .route({
    method: 'PUT',
    path: '/modalities/{id}',
    tags: ['Networking'],
    summary: 'Update DICOM modality',
    description:
      'Define a new DICOM modality, or update an existing one. This change is permanent iff. `DicomModalitiesInDatabase` is `true`, otherwise it is lost at the next restart of Orthanc.',
  })
  .input(
    v.object({
      id: v.string(),
      AET: v.optional(v.pipe(v.string(), v.description('AET of the remote DICOM modality'))),
      AllowEcho: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether to accept C-ECHO SCU commands issued by the remote modality'),
        ),
      ),
      AllowFind: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether to accept C-FIND SCU commands issued by the remote modality'),
        ),
      ),
      AllowFindWorklist: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether to accept C-FIND SCU commands for worklists issued by the remote modality',
          ),
        ),
      ),
      AllowGet: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether to accept C-GET SCU commands issued by the remote modality'),
        ),
      ),
      AllowMove: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether to accept C-MOVE SCU commands issued by the remote modality'),
        ),
      ),
      AllowStorageCommitment: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether to accept storage commitment requests issued by the remote modality',
          ),
        ),
      ),
      AllowStore: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether to accept C-STORE SCU commands issued by the remote modality'),
        ),
      ),
      AllowTranscoding: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether to allow transcoding for operations initiated by this modality. This option applies to Orthanc C-GET SCP and to Orthanc C-STORE SCU. It only has an effect if the global option `EnableTranscoding` is set to `true`.',
          ),
        ),
      ),
      Host: v.optional(
        v.pipe(
          v.string(),
          v.description('Host address of the remote DICOM modality (typically, an IP address)'),
        ),
      ),
      Manufacturer: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Manufacturer of the remote DICOM modality (check configuration option `DicomModalities` for possible values',
          ),
        ),
      ),
      Port: v.optional(v.pipe(v.number(), v.description('TCP port of the remote DICOM modality'))),
      UseDicomTls: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether to use DICOM TLS in the SCU connection initiated by Orthanc (new in Orthanc 1.9.0)',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteModalitiesId = os
  .route({
    method: 'DELETE',
    path: '/modalities/{id}',
    tags: ['Networking'],
    summary: 'Delete DICOM modality',
    description:
      'Delete one DICOM modality. This change is permanent iff. `DicomModalitiesInDatabase` is `true`, otherwise it is lost at the next restart of Orthanc.',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getModalitiesIdConfiguration = os
  .route({
    method: 'GET',
    path: '/modalities/{id}/configuration',
    tags: ['Networking'],
    summary: 'Get modality configuration',
    description: 'Get detailed information about the configuration of some DICOM modality',
  })
  .input(v.object({ id: v.string() }))
  .output(
    v.pipe(
      v.any(),
      v.description('Configuration of the modality'),
      v.metadata({
        examples: [
          {
            AET: 'ORTHANCTEST',
            AllowEcho: true,
            AllowEventReport: true,
            AllowFind: true,
            AllowFindWorklist: true,
            AllowGet: true,
            AllowMove: true,
            AllowNAction: true,
            AllowStore: true,
            AllowTranscoding: true,
            Host: '127.0.1.1',
            Manufacturer: 'Generic',
            Port: 5001,
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postModalitiesIdEcho = os
  .route({
    method: 'POST',
    path: '/modalities/{id}/echo',
    tags: ['Networking'],
    summary: 'Trigger C-ECHO SCU',
    description:
      'Trigger C-ECHO SCU command against the DICOM modality whose identifier is provided in URL: https://book.orthanc-server.com/users/rest.html#performing-c-echo',
  })
  .input(
    v.object({
      id: v.string(),
      CheckFind: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Issue a dummy C-FIND command after the C-GET SCU, in order to check whether the remote modality knows about Orthanc. This field defaults to the value of the `DicomEchoChecksFind` configuration option. New in Orthanc 1.8.1.',
          ),
        ),
      ),
      Timeout: v.optional(
        v.pipe(v.number(), v.description('Timeout for the C-ECHO command, in seconds')),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postModalitiesIdFind = os
  .route({
    method: 'POST',
    path: '/modalities/{id}/find',
    tags: ['Networking'],
    summary: 'Hierarchical C-FIND SCU',
    description:
      'Trigger a sequence of C-FIND SCU commands against the DICOM modality whose identifier is provided in URL, in order to discover a hierarchy of matching patients/studies/series. Deprecated in favor of `/modalities/{id}/query`.',
    deprecated: true,
  })
  .input(v.object({ id: v.string() }))
  .output(
    v.pipe(
      v.any(),
      v.description(
        'JSON array describing the DICOM tags of the matching patients, embedding the matching studies, then the matching series.',
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postModalitiesIdFindInstance = os
  .route({
    method: 'POST',
    path: '/modalities/{id}/find-instance',
    tags: ['Networking'],
    summary: 'C-FIND SCU for instances',
    description:
      'Trigger C-FIND SCU command against the DICOM modality whose identifier is provided in URL, in order to find an instance. Deprecated in favor of `/modalities/{id}/query`.',
    deprecated: true,
  })
  .input(v.object({ id: v.string() }))
  .output(
    v.pipe(
      v.any(),
      v.description('JSON array describing the DICOM tags of the matching instances'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postModalitiesIdFindPatient = os
  .route({
    method: 'POST',
    path: '/modalities/{id}/find-patient',
    tags: ['Networking'],
    summary: 'C-FIND SCU for patients',
    description:
      'Trigger C-FIND SCU command against the DICOM modality whose identifier is provided in URL, in order to find a patient. Deprecated in favor of `/modalities/{id}/query`.',
    deprecated: true,
  })
  .input(v.object({ id: v.string() }))
  .output(
    v.pipe(v.any(), v.description('JSON array describing the DICOM tags of the matching patients')),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postModalitiesIdFindSeries = os
  .route({
    method: 'POST',
    path: '/modalities/{id}/find-series',
    tags: ['Networking'],
    summary: 'C-FIND SCU for series',
    description:
      'Trigger C-FIND SCU command against the DICOM modality whose identifier is provided in URL, in order to find a series. Deprecated in favor of `/modalities/{id}/query`.',
    deprecated: true,
  })
  .input(v.object({ id: v.string() }))
  .output(
    v.pipe(v.any(), v.description('JSON array describing the DICOM tags of the matching series')),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postModalitiesIdFindStudy = os
  .route({
    method: 'POST',
    path: '/modalities/{id}/find-study',
    tags: ['Networking'],
    summary: 'C-FIND SCU for studies',
    description:
      'Trigger C-FIND SCU command against the DICOM modality whose identifier is provided in URL, in order to find a study. Deprecated in favor of `/modalities/{id}/query`.',
    deprecated: true,
  })
  .input(v.object({ id: v.string() }))
  .output(
    v.pipe(v.any(), v.description('JSON array describing the DICOM tags of the matching studies')),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postModalitiesIdFindWorklist = os
  .route({
    method: 'POST',
    path: '/modalities/{id}/find-worklist',
    tags: ['Networking'],
    summary: 'C-FIND SCU for worklist',
    description:
      'Trigger C-FIND SCU command against the remote worklists of the DICOM modality whose identifier is provided in URL',
  })
  .input(
    v.object({
      id: v.string(),
      Full: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
          ),
        ),
      ),
      Query: v.optional(
        v.pipe(
          v.object({}),
          v.description('Associative array containing the filter on the values of the DICOM tags'),
        ),
      ),
      Short: v.optional(
        v.pipe(
          v.boolean(),
          v.description('If set to `true`, report the DICOM tags in hexadecimal format'),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.any(),
      v.description('JSON array describing the DICOM tags of the matching worklists'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postModalitiesIdMove = os
  .route({
    method: 'POST',
    path: '/modalities/{id}/move',
    tags: ['Networking'],
    summary: 'Trigger C-MOVE SCU',
    description:
      'Start a C-MOVE SCU command as a job, in order to drive the execution of a sequence of C-STORE commands by some remote DICOM modality whose identifier is provided in the URL: https://book.orthanc-server.com/users/rest.html#performing-c-move',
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
      Level: v.optional(
        v.pipe(
          v.string(),
          v.description('Level of the query (`Patient`, `Study`, `Series` or `Instance`)'),
        ),
      ),
      LocalAet: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Local AET that is used for this commands, defaults to `DicomAet` configuration option. Ignored if `DicomModalities` already sets `LocalAet` for this modality.',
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
      Resources: v.optional(
        v.pipe(
          v.array(v.object({})),
          v.description('List of queries identifying all the DICOM resources to be sent'),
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
      TargetAet: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Target AET that will be used by the remote DICOM modality as a target for its C-STORE SCU commands, defaults to `DicomAet` configuration option in order to do a simple query/retrieve',
          ),
        ),
      ),
      Timeout: v.optional(
        v.pipe(v.number(), v.description('Timeout for the C-MOVE command, in seconds')),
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

export const postModalitiesIdQuery = os
  .route({
    method: 'POST',
    path: '/modalities/{id}/query',
    tags: ['Networking'],
    summary: 'Trigger C-FIND SCU',
    description:
      'Trigger C-FIND SCU command against the DICOM modality whose identifier is provided in URL: https://book.orthanc-server.com/users/rest.html#performing-query-retrieve-c-find-and-find-with-rest',
  })
  .input(
    v.object({
      id: v.string(),
      Level: v.optional(
        v.pipe(
          v.string(),
          v.description('Level of the query (`Patient`, `Study`, `Series` or `Instance`)'),
        ),
      ),
      LocalAet: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Local AET that is used for this commands, defaults to `DicomAet` configuration option. Ignored if `DicomModalities` already sets `LocalAet` for this modality.',
          ),
        ),
      ),
      Normalize: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether to normalize the query, i.e. whether to wipe out from the query, the DICOM tags that are not applicable for the query-retrieve level of interest',
          ),
        ),
      ),
      Query: v.optional(
        v.pipe(
          v.object({}),
          v.description('Associative array containing the filter on the values of the DICOM tags'),
        ),
      ),
      Timeout: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Timeout for the C-FIND command and subsequent C-MOVE retrievals, in seconds (new in Orthanc 1.9.1)',
          ),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.partial(
        v.object({
          ID: v.pipe(
            v.object({}),
            v.description('Identifier of the query, to be used with `/queries/{id}`'),
          ),
          Path: v.pipe(v.object({}), v.description('Root path to the query in the REST API')),
        }),
      ),
      v.description(''),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postModalitiesIdStorageCommitment = os
  .route({
    method: 'POST',
    path: '/modalities/{id}/storage-commitment',
    tags: ['Networking'],
    summary: 'Trigger storage commitment request',
    description:
      'Trigger a storage commitment request to some remote DICOM modality whose identifier is provided in the URL: https://book.orthanc-server.com/users/storage-commitment.html#storage-commitment-scu',
  })
  .input(
    v.object({
      id: v.string(),
      DicomInstances: v.optional(
        v.pipe(
          v.array(v.object({})),
          v.description(
            'List of DICOM resources that are not necessarily stored within Orthanc, but that must be checked by storage commitment. This is a list of JSON objects that must contain the `SOPClassUID` and `SOPInstanceUID` fields.',
          ),
        ),
      ),
      Resources: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'List of the Orthanc identifiers of the DICOM resources to be checked by storage commitment',
          ),
        ),
      ),
      Timeout: v.optional(
        v.pipe(
          v.number(),
          v.description('Timeout for the storage commitment command (new in Orthanc 1.9.1)'),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.partial(
        v.object({
          ID: v.pipe(
            v.object({}),
            v.description(
              'Identifier of the storage commitment report, to be used with `/storage-commitment/{id}`',
            ),
          ),
          Path: v.pipe(
            v.object({}),
            v.description('Root path to the storage commitment report in the REST API'),
          ),
        }),
      ),
      v.description(''),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postModalitiesIdStore = os
  .route({
    method: 'POST',
    path: '/modalities/{id}/store',
    tags: ['Networking'],
    summary: 'Trigger C-STORE SCU',
    description:
      'Start a C-STORE SCU command as a job, in order to send DICOM resources stored locally to some remote DICOM modality whose identifier is provided in the URL: https://book.orthanc-server.com/users/rest.html#rest-store-scu',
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
      CalledAet: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Called AET that is used for this commands, defaults to `AET` configuration option. Allows you to overwrite the destination AET for a specific operation.',
          ),
        ),
      ),
      Host: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Host that is used for this commands, defaults to `Host` configuration option. Allows you to overwrite the destination host for a specific operation.',
          ),
        ),
      ),
      LocalAet: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Local AET that is used for this commands, defaults to `DicomAet` configuration option. Ignored if `DicomModalities` already sets `LocalAet` for this modality.',
          ),
        ),
      ),
      MoveOriginatorAet: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Move originator AET that is used for this commands, in order to fake a C-MOVE SCU',
          ),
        ),
      ),
      MoveOriginatorID: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Move originator ID that is used for this commands, in order to fake a C-MOVE SCU',
          ),
        ),
      ),
      Permissive: v.optional(
        v.pipe(
          v.boolean(),
          v.description('If `true`, ignore errors during the individual steps of the job.'),
        ),
      ),
      Port: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Port that is used for this commands, defaults to `Port` configuration option. Allows you to overwrite the destination port for a specific operation.',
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
      Resources: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('List of the Orthanc identifiers of all the DICOM resources to be sent'),
        ),
      ),
      StorageCommitment: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether to chain C-STORE with DICOM storage commitment to validate the success of the transmission: https://book.orthanc-server.com/users/storage-commitment.html#chaining-c-store-with-storage-commitment',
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
      Timeout: v.optional(
        v.pipe(v.number(), v.description('Timeout for the C-STORE command, in seconds')),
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

export const postModalitiesIdStoreStraight = os
  .route({
    method: 'POST',
    path: '/modalities/{id}/store-straight',
    tags: ['Networking'],
    summary: 'Straight C-STORE SCU',
    description:
      'Synchronously send the DICOM instance in the POST body to the remote DICOM modality whose identifier is provided in URL, without having to first store it locally within Orthanc. This is an alternative to command-line tools such as `storescu` from DCMTK or dcm4che.',
  })
  .input(v.object({ id: v.string() }))
  .output(
    v.pipe(
      v.partial(
        v.object({
          SOPClassUID: v.pipe(
            v.string(),
            v.description('SOP class UID of the DICOM instance, if the C-STORE SCU has succeeded'),
          ),
          SOPInstanceUID: v.pipe(
            v.string(),
            v.description(
              'SOP instance UID of the DICOM instance, if the C-STORE SCU has succeeded',
            ),
          ),
        }),
      ),
      v.description(''),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
