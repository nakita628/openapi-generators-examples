import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const modalitiesRouter = t.router({
  getModalities: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description:
            'JSON array containing either the identifiers of the modalities, or detailed information about the modalities (if `expand` argument is provided)',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModalitiesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({ description: 'List of the available operations' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putModalitiesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          AET: Schema.optionalKey(
            Schema.String.annotate({ description: 'AET of the remote DICOM modality' }),
          ),
          AllowEcho: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to accept C-ECHO SCU commands issued by the remote modality',
            }),
          ),
          AllowFind: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to accept C-FIND SCU commands issued by the remote modality',
            }),
          ),
          AllowFindWorklist: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to accept C-FIND SCU commands for worklists issued by the remote modality',
            }),
          ),
          AllowGet: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to accept C-GET SCU commands issued by the remote modality',
            }),
          ),
          AllowMove: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to accept C-MOVE SCU commands issued by the remote modality',
            }),
          ),
          AllowStorageCommitment: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to accept storage commitment requests issued by the remote modality',
            }),
          ),
          AllowStore: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to accept C-STORE SCU commands issued by the remote modality',
            }),
          ),
          AllowTranscoding: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to allow transcoding for operations initiated by this modality. This option applies to Orthanc C-GET SCP and to Orthanc C-STORE SCU. It only has an effect if the global option `EnableTranscoding` is set to `true`.',
            }),
          ),
          Host: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Host address of the remote DICOM modality (typically, an IP address)',
            }),
          ),
          Manufacturer: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Manufacturer of the remote DICOM modality (check configuration option `DicomModalities` for possible values',
            }),
          ),
          Port: Schema.optionalKey(
            Schema.Number.annotate({ description: 'TCP port of the remote DICOM modality' }),
          ),
          UseDicomTls: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to use DICOM TLS in the SCU connection initiated by Orthanc (new in Orthanc 1.9.0)',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModalitiesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModalitiesIdConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description: 'Configuration of the modality',
          jsonSchemaExamples: [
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdEcho: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          CheckFind: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Issue a dummy C-FIND command after the C-GET SCU, in order to check whether the remote modality knows about Orthanc. This field defaults to the value of the `DicomEchoChecksFind` configuration option. New in Orthanc 1.8.1.',
            }),
          ),
          Timeout: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Timeout for the C-ECHO command, in seconds' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdFind: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          body: Schema.Unknown.annotate({
            description: 'Associative array containing the query on the values of the DICOM tags',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description:
            'JSON array describing the DICOM tags of the matching patients, embedding the matching studies, then the matching series.',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdFindInstance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          body: Schema.Unknown.annotate({
            description: 'Associative array containing the query on the values of the DICOM tags',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description: 'JSON array describing the DICOM tags of the matching instances',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdFindPatient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          body: Schema.Unknown.annotate({
            description: 'Associative array containing the query on the values of the DICOM tags',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description: 'JSON array describing the DICOM tags of the matching patients',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdFindSeries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          body: Schema.Unknown.annotate({
            description: 'Associative array containing the query on the values of the DICOM tags',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description: 'JSON array describing the DICOM tags of the matching series',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdFindStudy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          body: Schema.Unknown.annotate({
            description: 'Associative array containing the query on the values of the DICOM tags',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description: 'JSON array describing the DICOM tags of the matching studies',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdFindWorklist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          Full: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
            }),
          ),
          Query: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Associative array containing the filter on the values of the DICOM tags',
            }),
          ),
          Short: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If set to `true`, report the DICOM tags in hexadecimal format',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description: 'JSON array describing the DICOM tags of the matching worklists',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdMove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          Asynchronous: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
            }),
          ),
          Level: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Level of the query (`Patient`, `Study`, `Series` or `Instance`)',
            }),
          ),
          LocalAet: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Local AET that is used for this commands, defaults to `DicomAet` configuration option. Ignored if `DicomModalities` already sets `LocalAet` for this modality.',
            }),
          ),
          Permissive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If `true`, ignore errors during the individual steps of the job.',
            }),
          ),
          Priority: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
            }),
          ),
          Resources: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description: 'List of queries identifying all the DICOM resources to be sent',
            }),
          ),
          Synchronous: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
            }),
          ),
          TargetAet: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Target AET that will be used by the remote DICOM modality as a target for its C-STORE SCU commands, defaults to `DicomAet` configuration option in order to do a simple query/retrieve',
            }),
          ),
          Timeout: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Timeout for the C-MOVE command, in seconds' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.optionalKey(
            Schema.String.annotate({ description: 'In asynchronous mode, identifier of the job' }),
          ),
          Path: Schema.optionalKey(
            Schema.String.annotate({
              description: 'In asynchronous mode, path to access the job in the REST API',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          Level: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Level of the query (`Patient`, `Study`, `Series` or `Instance`)',
            }),
          ),
          LocalAet: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Local AET that is used for this commands, defaults to `DicomAet` configuration option. Ignored if `DicomModalities` already sets `LocalAet` for this modality.',
            }),
          ),
          Normalize: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to normalize the query, i.e. whether to wipe out from the query, the DICOM tags that are not applicable for the query-retrieve level of interest',
            }),
          ),
          Query: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Associative array containing the filter on the values of the DICOM tags',
            }),
          ),
          Timeout: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Timeout for the C-FIND command and subsequent C-MOVE retrievals, in seconds (new in Orthanc 1.9.1)',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Identifier of the query, to be used with `/queries/{id}`',
            }),
          ),
          Path: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'Root path to the query in the REST API' }),
          ),
        }).annotate({ description: '' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdStorageCommitment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          DicomInstances: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description:
                'List of DICOM resources that are not necessarily stored within Orthanc, but that must be checked by storage commitment. This is a list of JSON objects that must contain the `SOPClassUID` and `SOPInstanceUID` fields.',
            }),
          ),
          Resources: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of the Orthanc identifiers of the DICOM resources to be checked by storage commitment',
            }),
          ),
          Timeout: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Timeout for the storage commitment command (new in Orthanc 1.9.1)',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Identifier of the storage commitment report, to be used with `/storage-commitment/{id}`',
            }),
          ),
          Path: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Root path to the storage commitment report in the REST API',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdStore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          Asynchronous: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
            }),
          ),
          CalledAet: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Called AET that is used for this commands, defaults to `AET` configuration option. Allows you to overwrite the destination AET for a specific operation.',
            }),
          ),
          Host: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Host that is used for this commands, defaults to `Host` configuration option. Allows you to overwrite the destination host for a specific operation.',
            }),
          ),
          LocalAet: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Local AET that is used for this commands, defaults to `DicomAet` configuration option. Ignored if `DicomModalities` already sets `LocalAet` for this modality.',
            }),
          ),
          MoveOriginatorAet: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Move originator AET that is used for this commands, in order to fake a C-MOVE SCU',
            }),
          ),
          MoveOriginatorID: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Move originator ID that is used for this commands, in order to fake a C-MOVE SCU',
            }),
          ),
          Permissive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If `true`, ignore errors during the individual steps of the job.',
            }),
          ),
          Port: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Port that is used for this commands, defaults to `Port` configuration option. Allows you to overwrite the destination port for a specific operation.',
            }),
          ),
          Priority: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
            }),
          ),
          Resources: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List of the Orthanc identifiers of all the DICOM resources to be sent',
            }),
          ),
          StorageCommitment: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to chain C-STORE with DICOM storage commitment to validate the success of the transmission: https://book.orthanc-server.com/users/storage-commitment.html#chaining-c-store-with-storage-commitment',
            }),
          ),
          Synchronous: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
            }),
          ),
          Timeout: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Timeout for the C-STORE command, in seconds' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.optionalKey(
            Schema.String.annotate({ description: 'In asynchronous mode, identifier of the job' }),
          ),
          Path: Schema.optionalKey(
            Schema.String.annotate({
              description: 'In asynchronous mode, path to access the job in the REST API',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdStoreStraight: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SOPClassUID: Schema.optionalKey(
            Schema.String.annotate({
              description: 'SOP class UID of the DICOM instance, if the C-STORE SCU has succeeded',
            }),
          ),
          SOPInstanceUID: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'SOP instance UID of the DICOM instance, if the C-STORE SCU has succeeded',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
