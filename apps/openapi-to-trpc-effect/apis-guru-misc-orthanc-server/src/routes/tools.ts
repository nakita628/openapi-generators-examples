import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const toolsRouter = t.router({
  getTools: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description: 'List of the available operations',
          jsonSchemaExamples: [
            [
              'accepted-transfer-syntaxes',
              'bulk-anonymize',
              'bulk-content',
              'bulk-delete',
              'bulk-modify',
              'create-archive',
              'create-dicom',
              'create-media',
              'create-media-extended',
              'default-encoding',
              'dicom-conformance',
              'dicom-echo',
              'execute-script',
              'find',
              'generate-uid',
              'invalidate-tags',
              'log-level',
              'log-level-dicom',
              'log-level-generic',
              'log-level-http',
              'log-level-jobs',
              'log-level-lua',
              'log-level-plugins',
              'log-level-sqlite',
              'lookup',
              'metrics',
              'metrics-prometheus',
              'now',
              'now-local',
              'reconstruct',
              'reset',
              'shutdown',
              'unknown-sop-class-accepted',
            ],
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsAcceptedTransferSyntaxes: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({ description: 'JSON array containing the transfer syntax UIDs' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putToolsAcceptedTransferSyntaxes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description:
            'JSON array containing a list of transfer syntax UIDs to be accepted. Wildcards `?` and `*` are accepted.',
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description: 'JSON array containing the now-accepted transfer syntax UIDs',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolsBulkAnonymize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Asynchronous: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
            }),
          ),
          DicomVersion: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Version of the DICOM standard to be used for anonymization. Check out configuration option `DeidentifyLogsDicomVersion` for possible values.',
            }),
          ),
          Force: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Allow the modification of tags related to DICOM identifiers, at the risk of breaking the DICOM model of the real world',
            }),
          ),
          Keep: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of DICOM tags whose value must not be destroyed by the anonymization. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
            }),
          ),
          KeepPrivateTags: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Keep the private tags from the DICOM instances (defaults to `false`)',
            }),
          ),
          KeepSource: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `false`, instructs Orthanc to the remove original resources. By default, the original resources are kept in Orthanc.',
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
          PrivateCreator: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The private creator to be used for private tags in `Replace`',
            }),
          ),
          Remove: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of additional tags to be removed from the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
            }),
          ),
          Replace: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Associative array to change the value of some DICOM tags in the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
            }),
          ),
          Resources: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of the Orthanc identifiers of the patients/studies/series/instances of interest.',
            }),
          ),
          Synchronous: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
            }),
          ),
          Transcode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
            }),
          ),
        }).annotate({ description: '' }),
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
        }).annotate({
          description: 'The list of all the resources that have been created by this anonymization',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolsBulkContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Full: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
            }),
          ),
          Level: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This optional argument specifies the level of interest (can be `Patient`, `Study`, `Series` or `Instance`). Orthanc will loop over the items inside `Resources`, and explore upward or downward in the DICOM hierarchy in order to find the level of interest.',
            }),
          ),
          Metadata: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true` (default value), the metadata associated with the resources will also be retrieved.',
            }),
          ),
          Resources: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of the Orthanc identifiers of the patients/studies/series/instances of interest.',
            }),
          ),
          Short: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If set to `true`, report the DICOM tags in hexadecimal format',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolsBulkDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Resources: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of the Orthanc identifiers of the patients/studies/series/instances of interest.',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolsBulkModify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Asynchronous: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
            }),
          ),
          Force: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Allow the modification of tags related to DICOM identifiers, at the risk of breaking the DICOM model of the real world',
            }),
          ),
          Keep: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Keep the original value of the specified tags, to be chosen among the `StudyInstanceUID`, `SeriesInstanceUID` and `SOPInstanceUID` tags. Avoid this feature as much as possible, as this breaks the DICOM model of the real world.',
            }),
          ),
          KeepSource: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `false`, instructs Orthanc to the remove original resources. By default, the original resources are kept in Orthanc.',
            }),
          ),
          Level: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Level of the modification (`Patient`, `Study`, `Series` or `Instance`). If absent, the level defaults to `Instance`, but is set to `Patient` if `PatientID` is modified, to `Study` if `StudyInstanceUID` is modified, or to `Series` if `SeriesInstancesUID` is modified. (new in Orthanc 1.9.7)',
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
          PrivateCreator: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The private creator to be used for private tags in `Replace`',
            }),
          ),
          Remove: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of tags that must be removed from the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
            }),
          ),
          RemovePrivateTags: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Remove the private tags from the DICOM instances (defaults to `false`)',
            }),
          ),
          Replace: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Associative array to change the value of some DICOM tags in the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
            }),
          ),
          Resources: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of the Orthanc identifiers of the patients/studies/series/instances of interest.',
            }),
          ),
          Synchronous: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
            }),
          ),
          Transcode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
            }),
          ),
        }).annotate({ description: '' }),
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
        }).annotate({
          description: 'The list of all the resources that have been altered by this modification',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolsCreateArchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Asynchronous: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, create the archive in asynchronous mode, which means that a job is submitted to create the archive in background.',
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
              description: 'The list of Orthanc identifiers of interest.',
            }),
          ),
          Synchronous: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, create the archive in synchronous mode, which means that the HTTP answer will directly contain the ZIP file. This is the default, easy behavior. However, if global configuration option "SynchronousZipStream" is set to "false", asynchronous transfers should be preferred for large amount of data, as the creation of the temporary file might lead to network timeouts.',
            }),
          ),
          Transcode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If present, the DICOM files in the archive will be transcoded to the provided transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.optionalKey(Schema.String.annotate({ description: 'Identifier of the job' })),
          Path: Schema.optionalKey(
            Schema.String.annotate({ description: 'Path to access the job in the REST API' }),
          ),
        }).annotate({
          description:
            'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolsCreateDicom: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Content: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This field can be used to embed an image (pixel data) or a PDF inside the created DICOM instance. The PNG image, the JPEG image or the PDF file must be provided using their [data URI scheme encoding](https://en.wikipedia.org/wiki/Data_URI_scheme). This field can possibly contain a JSON array, in which case a DICOM series is created containing one DICOM instance for each item in the `Content` field.',
            }),
          ),
          Force: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Avoid the consistency checks for the DICOM tags that enforce the DICOM model of the real-world. You can notably use this flag if you need to manually set the tags `StudyInstanceUID`, `SeriesInstanceUID`, or `SOPInstanceUID`. Be careful with this feature.',
            }),
          ),
          InterpretBinaryTags: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If some value in the `Tags` associative array is formatted according to some [data URI scheme encoding](https://en.wikipedia.org/wiki/Data_URI_scheme), whether this value is decoded to a binary value or kept as such (`true` by default)',
            }),
          ),
          Parent: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If present, the newly created instance will be attached to the parent DICOM resource whose Orthanc identifier is contained in this field. The DICOM tags of the parent modules in the DICOM hierarchy will be automatically copied to the newly created instance.',
            }),
          ),
          PrivateCreator: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The private creator to be used for private tags in `Tags`',
            }),
          ),
          Tags: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Associative array containing the tags of the new instance to be created',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Orthanc identifier of the newly created instance',
            }),
          ),
          Path: Schema.optionalKey(
            Schema.String.annotate({ description: 'Path to access the instance in the REST API' }),
          ),
        }).annotate({ description: '' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolsCreateMedia: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Asynchronous: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, create the archive in asynchronous mode, which means that a job is submitted to create the archive in background.',
            }),
          ),
          Extended: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, will include additional tags such as `SeriesDescription`, leading to a so-called *extended DICOMDIR*. Default value is `false`.',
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
              description: 'The list of Orthanc identifiers of interest.',
            }),
          ),
          Synchronous: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, create the archive in synchronous mode, which means that the HTTP answer will directly contain the ZIP file. This is the default, easy behavior. However, if global configuration option "SynchronousZipStream" is set to "false", asynchronous transfers should be preferred for large amount of data, as the creation of the temporary file might lead to network timeouts.',
            }),
          ),
          Transcode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If present, the DICOM files in the archive will be transcoded to the provided transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.optionalKey(Schema.String.annotate({ description: 'Identifier of the job' })),
          Path: Schema.optionalKey(
            Schema.String.annotate({ description: 'Path to access the job in the REST API' }),
          ),
        }).annotate({
          description:
            'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolsCreateMediaExtended: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Asynchronous: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, create the archive in asynchronous mode, which means that a job is submitted to create the archive in background.',
            }),
          ),
          Extended: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, will include additional tags such as `SeriesDescription`, leading to a so-called *extended DICOMDIR*. Default value is `true`.',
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
              description: 'The list of Orthanc identifiers of interest.',
            }),
          ),
          Synchronous: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, create the archive in synchronous mode, which means that the HTTP answer will directly contain the ZIP file. This is the default, easy behavior. However, if global configuration option "SynchronousZipStream" is set to "false", asynchronous transfers should be preferred for large amount of data, as the creation of the temporary file might lead to network timeouts.',
            }),
          ),
          Transcode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If present, the DICOM files in the archive will be transcoded to the provided transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.optionalKey(Schema.String.annotate({ description: 'Identifier of the job' })),
          Path: Schema.optionalKey(
            Schema.String.annotate({ description: 'Path to access the job in the REST API' }),
          ),
        }).annotate({
          description:
            'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsDefaultEncoding: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putToolsDefaultEncoding: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getToolsDicomConformance: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postToolsDicomEcho: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AET: Schema.optionalKey(
            Schema.String.annotate({ description: 'AET of the remote DICOM modality' }),
          ),
          CheckFind: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Issue a dummy C-FIND command after the C-GET SCU, in order to check whether the remote modality knows about Orthanc. This field defaults to the value of the `DicomEchoChecksFind` configuration option. New in Orthanc 1.8.1.',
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
          Timeout: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Timeout for the C-ECHO command, in seconds' }),
          ),
          UseDicomTls: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to use DICOM TLS in the SCU connection initiated by Orthanc (new in Orthanc 1.9.0)',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolsExecuteScript: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postToolsFind: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CaseSensitive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Enable case-sensitive search for PN value representations (defaults to configuration option `CaseSensitivePN`)',
            }),
          ),
          Expand: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Also retrieve the content of the matching resources, not only their Orthanc identifiers',
            }),
          ),
          Full: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
            }),
          ),
          Level: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Level of the query (`Patient`, `Study`, `Series` or `Instance`)',
            }),
          ),
          Limit: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Limit the number of reported resources' }),
          ),
          Query: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Associative array containing the filter on the values of the DICOM tags',
            }),
          ),
          RequestedTags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A list of DICOM tags to include in the response (applicable only if "Expand" is set to true).  The tags requested tags are returned in the \'RequestedTags\' field in the response.  Note that, if you are requesting tags that are not listed in the Main Dicom Tags stored in DB, building the response might be slow since Orthanc will need to access the DICOM files.  If not specified, Orthanc will return all Main Dicom Tags to keep backward compatibility with Orthanc prior to 1.11.0.',
            }),
          ),
          Short: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If set to `true`, report the DICOM tags in hexadecimal format',
            }),
          ),
          Since: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Show only the resources since the provided index (in conjunction with `Limit`)',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description:
            'JSON array containing either the Orthanc identifiers, or detailed information about the reported resources (if `Expand` argument is `true`)',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsGenerateUid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ level: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolsInvalidateTags: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getToolsLogLevel: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putToolsLogLevel: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getToolsLogLevelDicom: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putToolsLogLevelDicom: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getToolsLogLevelGeneric: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putToolsLogLevelGeneric: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getToolsLogLevelHttp: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putToolsLogLevelHttp: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getToolsLogLevelJobs: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putToolsLogLevelJobs: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getToolsLogLevelLua: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putToolsLogLevelLua: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getToolsLogLevelPlugins: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putToolsLogLevelPlugins: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getToolsLogLevelSqlite: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putToolsLogLevelSqlite: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postToolsLookup: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description:
            'JSON array containing a list of matching Orthanc resources, each item in the list corresponding to a JSON object with the fields `Type`, `ID` and `Path` identifying one DICOM resource that is stored by Orthanc',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsMetrics: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putToolsMetrics: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getToolsMetricsPrometheus: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getToolsNow: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getToolsNowLocal: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postToolsReconstruct: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ReconstructFiles: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Also reconstruct the files of the resources (e.g: apply IngestTranscoding, StorageCompression). 'false' by default. (New in Orthanc 1.11.0)",
            }),
          ),
        }).annotate({ description: '' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolsReset: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postToolsShutdown: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getToolsUnknownSopClassAccepted: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putToolsUnknownSopClassAccepted: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
