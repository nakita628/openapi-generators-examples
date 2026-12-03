import { os } from '@orpc/server'
import { type } from 'arktype'

export const getModalities = os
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
  .input(type({ id: type('string') }))
  .output(type('unknown').describe('List of the available operations'))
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
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getModalitiesIdConfiguration = os
  .route({
    method: 'GET',
    path: '/modalities/{id}/configuration',
    tags: ['Networking'],
    summary: 'Get modality configuration',
    description: 'Get detailed information about the configuration of some DICOM modality',
  })
  .input(type({ id: type('string') }))
  .output(type('unknown').describe('Configuration of the modality'))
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
    type({
      id: type('string'),
      'CheckFind?': type('boolean').describe(
        'Issue a dummy C-FIND command after the C-GET SCU, in order to check whether the remote modality knows about Orthanc. This field defaults to the value of the `DicomEchoChecksFind` configuration option. New in Orthanc 1.8.1.',
      ),
      'Timeout?': type('number').describe('Timeout for the C-ECHO command, in seconds'),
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
  .input(type({ id: type('string') }))
  .output(
    type('unknown').describe(
      'JSON array describing the DICOM tags of the matching patients, embedding the matching studies, then the matching series.',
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
  .input(type({ id: type('string') }))
  .output(
    type('unknown').describe('JSON array describing the DICOM tags of the matching instances'),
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
  .input(type({ id: type('string') }))
  .output(type('unknown').describe('JSON array describing the DICOM tags of the matching patients'))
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
  .input(type({ id: type('string') }))
  .output(type('unknown').describe('JSON array describing the DICOM tags of the matching series'))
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
  .input(type({ id: type('string') }))
  .output(type('unknown').describe('JSON array describing the DICOM tags of the matching studies'))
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
