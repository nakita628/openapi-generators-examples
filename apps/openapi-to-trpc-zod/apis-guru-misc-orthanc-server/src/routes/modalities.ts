import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const modalitiesRouter = t.router({
  getModalities: t.procedure
    .input(z.object({ expand: z.string().exactOptional() }))
    .output(
      z
        .any()
        .meta({
          description:
            'JSON array containing either the identifiers of the modalities, or detailed information about the modalities (if `expand` argument is provided)',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModalitiesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.any().meta({ description: 'List of the available operations' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putModalitiesId: t.procedure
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
          .meta({
            description: 'Whether to accept C-GET SCU commands issued by the remote modality',
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModalitiesId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getModalitiesIdConfiguration: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdEcho: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdFind: t.procedure
    .input(
      z.object({
        id: z.string(),
        body: z
          .any()
          .meta({
            description: 'Associative array containing the query on the values of the DICOM tags',
          }),
      }),
    )
    .output(
      z
        .any()
        .meta({
          description:
            'JSON array describing the DICOM tags of the matching patients, embedding the matching studies, then the matching series.',
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdFindInstance: t.procedure
    .input(
      z.object({
        id: z.string(),
        body: z
          .any()
          .meta({
            description: 'Associative array containing the query on the values of the DICOM tags',
          }),
      }),
    )
    .output(
      z
        .any()
        .meta({ description: 'JSON array describing the DICOM tags of the matching instances' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdFindPatient: t.procedure
    .input(
      z.object({
        id: z.string(),
        body: z
          .any()
          .meta({
            description: 'Associative array containing the query on the values of the DICOM tags',
          }),
      }),
    )
    .output(
      z
        .any()
        .meta({ description: 'JSON array describing the DICOM tags of the matching patients' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdFindSeries: t.procedure
    .input(
      z.object({
        id: z.string(),
        body: z
          .any()
          .meta({
            description: 'Associative array containing the query on the values of the DICOM tags',
          }),
      }),
    )
    .output(
      z.any().meta({ description: 'JSON array describing the DICOM tags of the matching series' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdFindStudy: t.procedure
    .input(
      z.object({
        id: z.string(),
        body: z
          .any()
          .meta({
            description: 'Associative array containing the query on the values of the DICOM tags',
          }),
      }),
    )
    .output(
      z.any().meta({ description: 'JSON array describing the DICOM tags of the matching studies' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdFindWorklist: t.procedure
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
      z
        .any()
        .meta({ description: 'JSON array describing the DICOM tags of the matching worklists' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdMove: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdQuery: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdStorageCommitment: t.procedure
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
          .meta({
            description: 'Timeout for the storage commitment command (new in Orthanc 1.9.1)',
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdStore: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdStoreStraight: t.procedure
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
              description:
                'SOP instance UID of the DICOM instance, if the C-STORE SCU has succeeded',
            })
            .exactOptional(),
        })
        .meta({ description: '' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
