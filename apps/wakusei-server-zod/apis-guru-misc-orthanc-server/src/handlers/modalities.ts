import { os } from '@orpc/server'
import * as z from 'zod'

export const getModalities = os
  .route({
    method: 'GET',
    path: '/modalities',
    tags: ['Networking'],
    summary: 'List DICOM modalities',
    description:
      'List all the DICOM modalities that are known to Orthanc. This corresponds either to the content of the `DicomModalities` configuration option, or to the information stored in the database if `DicomModalitiesInDatabase` is `true`.',
  })
  .input(z.object({ expand: z.string().exactOptional() }))
  .output(
    z
      .any()
      .meta({
        description:
          'JSON array containing either the identifiers of the modalities, or detailed information about the modalities (if `expand` argument is provided)',
      }),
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
  .input(z.object({ id: z.string() }))
  .output(z.any().meta({ description: 'List of the available operations' }))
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
    z.object({
      id: z.string(),
      AET: z.string().meta({ description: 'AET of the remote DICOM modality' }).exactOptional(),
      AllowEcho: z
        .boolean()
        .meta({
          description: 'Whether to accept C-ECHO SCU commands issued by the remote modality',
        })
        .exactOptional(),
      AllowFind: z
        .boolean()
        .meta({
          description: 'Whether to accept C-FIND SCU commands issued by the remote modality',
        })
        .exactOptional(),
      AllowFindWorklist: z
        .boolean()
        .meta({
          description:
            'Whether to accept C-FIND SCU commands for worklists issued by the remote modality',
        })
        .exactOptional(),
      AllowGet: z
        .boolean()
        .meta({ description: 'Whether to accept C-GET SCU commands issued by the remote modality' })
        .exactOptional(),
      AllowMove: z
        .boolean()
        .meta({
          description: 'Whether to accept C-MOVE SCU commands issued by the remote modality',
        })
        .exactOptional(),
      AllowStorageCommitment: z
        .boolean()
        .meta({
          description:
            'Whether to accept storage commitment requests issued by the remote modality',
        })
        .exactOptional(),
      AllowStore: z
        .boolean()
        .meta({
          description: 'Whether to accept C-STORE SCU commands issued by the remote modality',
        })
        .exactOptional(),
      AllowTranscoding: z
        .boolean()
        .meta({
          description:
            'Whether to allow transcoding for operations initiated by this modality. This option applies to Orthanc C-GET SCP and to Orthanc C-STORE SCU. It only has an effect if the global option `EnableTranscoding` is set to `true`.',
        })
        .exactOptional(),
      Host: z
        .string()
        .meta({
          description: 'Host address of the remote DICOM modality (typically, an IP address)',
        })
        .exactOptional(),
      Manufacturer: z
        .string()
        .meta({
          description:
            'Manufacturer of the remote DICOM modality (check configuration option `DicomModalities` for possible values',
        })
        .exactOptional(),
      Port: z
        .number()
        .meta({ description: 'TCP port of the remote DICOM modality' })
        .exactOptional(),
      UseDicomTls: z
        .boolean()
        .meta({
          description:
            'Whether to use DICOM TLS in the SCU connection initiated by Orthanc (new in Orthanc 1.9.0)',
        })
        .exactOptional(),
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
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getModalitiesIdConfiguration = os
  .route({
    method: 'GET',
    path: '/modalities/{id}/configuration',
    tags: ['Networking'],
    summary: 'Get modality configuration',
    description: 'Get detailed information about the configuration of some DICOM modality',
  })
  .input(z.object({ id: z.string() }))
  .output(
    z
      .any()
      .meta({
        description: 'Configuration of the modality',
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
    z.object({
      id: z.string(),
      CheckFind: z
        .boolean()
        .meta({
          description:
            'Issue a dummy C-FIND command after the C-GET SCU, in order to check whether the remote modality knows about Orthanc. This field defaults to the value of the `DicomEchoChecksFind` configuration option. New in Orthanc 1.8.1.',
        })
        .exactOptional(),
      Timeout: z
        .number()
        .meta({ description: 'Timeout for the C-ECHO command, in seconds' })
        .exactOptional(),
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
  .input(z.object({ id: z.string() }))
  .output(
    z
      .any()
      .meta({
        description:
          'JSON array describing the DICOM tags of the matching patients, embedding the matching studies, then the matching series.',
      }),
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
  .input(z.object({ id: z.string() }))
  .output(
    z.any().meta({ description: 'JSON array describing the DICOM tags of the matching instances' }),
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
  .input(z.object({ id: z.string() }))
  .output(
    z.any().meta({ description: 'JSON array describing the DICOM tags of the matching patients' }),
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
  .input(z.object({ id: z.string() }))
  .output(
    z.any().meta({ description: 'JSON array describing the DICOM tags of the matching series' }),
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
  .input(z.object({ id: z.string() }))
  .output(
    z.any().meta({ description: 'JSON array describing the DICOM tags of the matching studies' }),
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
    z.object({
      id: z.string(),
      Full: z
        .boolean()
        .meta({
          description:
            'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
        })
        .exactOptional(),
      Query: z
        .object({})
        .meta({
          description: 'Associative array containing the filter on the values of the DICOM tags',
        })
        .exactOptional(),
      Short: z
        .boolean()
        .meta({ description: 'If set to `true`, report the DICOM tags in hexadecimal format' })
        .exactOptional(),
    }),
  )
  .output(
    z.any().meta({ description: 'JSON array describing the DICOM tags of the matching worklists' }),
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
    z.object({
      id: z.string(),
      Asynchronous: z
        .boolean()
        .meta({
          description:
            'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
        })
        .exactOptional(),
      Level: z
        .string()
        .meta({ description: 'Level of the query (`Patient`, `Study`, `Series` or `Instance`)' })
        .exactOptional(),
      LocalAet: z
        .string()
        .meta({
          description:
            'Local AET that is used for this commands, defaults to `DicomAet` configuration option. Ignored if `DicomModalities` already sets `LocalAet` for this modality.',
        })
        .exactOptional(),
      Permissive: z
        .boolean()
        .meta({ description: 'If `true`, ignore errors during the individual steps of the job.' })
        .exactOptional(),
      Priority: z
        .number()
        .meta({
          description:
            'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
        })
        .exactOptional(),
      Resources: z
        .array(z.object({}))
        .meta({ description: 'List of queries identifying all the DICOM resources to be sent' })
        .exactOptional(),
      Synchronous: z
        .boolean()
        .meta({
          description:
            'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
        })
        .exactOptional(),
      TargetAet: z
        .string()
        .meta({
          description:
            'Target AET that will be used by the remote DICOM modality as a target for its C-STORE SCU commands, defaults to `DicomAet` configuration option in order to do a simple query/retrieve',
        })
        .exactOptional(),
      Timeout: z
        .number()
        .meta({ description: 'Timeout for the C-MOVE command, in seconds' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        ID: z
          .string()
          .meta({ description: 'In asynchronous mode, identifier of the job' })
          .exactOptional(),
        Path: z
          .string()
          .meta({ description: 'In asynchronous mode, path to access the job in the REST API' })
          .exactOptional(),
      })
      .meta({ description: '' }),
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
    z.object({
      id: z.string(),
      Level: z
        .string()
        .meta({ description: 'Level of the query (`Patient`, `Study`, `Series` or `Instance`)' })
        .exactOptional(),
      LocalAet: z
        .string()
        .meta({
          description:
            'Local AET that is used for this commands, defaults to `DicomAet` configuration option. Ignored if `DicomModalities` already sets `LocalAet` for this modality.',
        })
        .exactOptional(),
      Normalize: z
        .boolean()
        .meta({
          description:
            'Whether to normalize the query, i.e. whether to wipe out from the query, the DICOM tags that are not applicable for the query-retrieve level of interest',
        })
        .exactOptional(),
      Query: z
        .object({})
        .meta({
          description: 'Associative array containing the filter on the values of the DICOM tags',
        })
        .exactOptional(),
      Timeout: z
        .number()
        .meta({
          description:
            'Timeout for the C-FIND command and subsequent C-MOVE retrievals, in seconds (new in Orthanc 1.9.1)',
        })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        ID: z
          .object({})
          .meta({ description: 'Identifier of the query, to be used with `/queries/{id}`' })
          .exactOptional(),
        Path: z
          .object({})
          .meta({ description: 'Root path to the query in the REST API' })
          .exactOptional(),
      })
      .meta({ description: '' }),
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
    z.object({
      id: z.string(),
      DicomInstances: z
        .array(z.object({}))
        .meta({
          description:
            'List of DICOM resources that are not necessarily stored within Orthanc, but that must be checked by storage commitment. This is a list of JSON objects that must contain the `SOPClassUID` and `SOPInstanceUID` fields.',
        })
        .exactOptional(),
      Resources: z
        .array(z.string())
        .meta({
          description:
            'List of the Orthanc identifiers of the DICOM resources to be checked by storage commitment',
        })
        .exactOptional(),
      Timeout: z
        .number()
        .meta({ description: 'Timeout for the storage commitment command (new in Orthanc 1.9.1)' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        ID: z
          .object({})
          .meta({
            description:
              'Identifier of the storage commitment report, to be used with `/storage-commitment/{id}`',
          })
          .exactOptional(),
        Path: z
          .object({})
          .meta({ description: 'Root path to the storage commitment report in the REST API' })
          .exactOptional(),
      })
      .meta({ description: '' }),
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
    z.object({
      id: z.string(),
      Asynchronous: z
        .boolean()
        .meta({
          description:
            'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
        })
        .exactOptional(),
      CalledAet: z
        .string()
        .meta({
          description:
            'Called AET that is used for this commands, defaults to `AET` configuration option. Allows you to overwrite the destination AET for a specific operation.',
        })
        .exactOptional(),
      Host: z
        .string()
        .meta({
          description:
            'Host that is used for this commands, defaults to `Host` configuration option. Allows you to overwrite the destination host for a specific operation.',
        })
        .exactOptional(),
      LocalAet: z
        .string()
        .meta({
          description:
            'Local AET that is used for this commands, defaults to `DicomAet` configuration option. Ignored if `DicomModalities` already sets `LocalAet` for this modality.',
        })
        .exactOptional(),
      MoveOriginatorAet: z
        .string()
        .meta({
          description:
            'Move originator AET that is used for this commands, in order to fake a C-MOVE SCU',
        })
        .exactOptional(),
      MoveOriginatorID: z
        .number()
        .meta({
          description:
            'Move originator ID that is used for this commands, in order to fake a C-MOVE SCU',
        })
        .exactOptional(),
      Permissive: z
        .boolean()
        .meta({ description: 'If `true`, ignore errors during the individual steps of the job.' })
        .exactOptional(),
      Port: z
        .number()
        .meta({
          description:
            'Port that is used for this commands, defaults to `Port` configuration option. Allows you to overwrite the destination port for a specific operation.',
        })
        .exactOptional(),
      Priority: z
        .number()
        .meta({
          description:
            'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
        })
        .exactOptional(),
      Resources: z
        .array(z.string())
        .meta({
          description: 'List of the Orthanc identifiers of all the DICOM resources to be sent',
        })
        .exactOptional(),
      StorageCommitment: z
        .boolean()
        .meta({
          description:
            'Whether to chain C-STORE with DICOM storage commitment to validate the success of the transmission: https://book.orthanc-server.com/users/storage-commitment.html#chaining-c-store-with-storage-commitment',
        })
        .exactOptional(),
      Synchronous: z
        .boolean()
        .meta({
          description:
            'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
        })
        .exactOptional(),
      Timeout: z
        .number()
        .meta({ description: 'Timeout for the C-STORE command, in seconds' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        ID: z
          .string()
          .meta({ description: 'In asynchronous mode, identifier of the job' })
          .exactOptional(),
        Path: z
          .string()
          .meta({ description: 'In asynchronous mode, path to access the job in the REST API' })
          .exactOptional(),
      })
      .meta({ description: '' }),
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
  .input(z.object({ id: z.string() }))
  .output(
    z
      .object({
        SOPClassUID: z
          .string()
          .meta({
            description: 'SOP class UID of the DICOM instance, if the C-STORE SCU has succeeded',
          })
          .exactOptional(),
        SOPInstanceUID: z
          .string()
          .meta({
            description: 'SOP instance UID of the DICOM instance, if the C-STORE SCU has succeeded',
          })
          .exactOptional(),
      })
      .meta({ description: '' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
