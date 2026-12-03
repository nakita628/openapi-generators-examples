import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const toolsRouter = t.router({
  getTools: t.procedure
    .output(
      z
        .any()
        .meta({
          description: 'List of the available operations',
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsAcceptedTransferSyntaxes: t.procedure
    .output(z.any().meta({ description: 'JSON array containing the transfer syntax UIDs' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putToolsAcceptedTransferSyntaxes: t.procedure
    .input(
      z
        .any()
        .meta({
          description:
            'JSON array containing a list of transfer syntax UIDs to be accepted. Wildcards `?` and `*` are accepted.',
        }),
    )
    .output(
      z.any().meta({ description: 'JSON array containing the now-accepted transfer syntax UIDs' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolsBulkAnonymize: t.procedure
    .input(
      z
        .object({
          Asynchronous: z
            .boolean()
            .meta({
              description:
                'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
            })
            .exactOptional(),
          DicomVersion: z
            .string()
            .meta({
              description:
                'Version of the DICOM standard to be used for anonymization. Check out configuration option `DeidentifyLogsDicomVersion` for possible values.',
            })
            .exactOptional(),
          Force: z
            .boolean()
            .meta({
              description:
                'Allow the modification of tags related to DICOM identifiers, at the risk of breaking the DICOM model of the real world',
            })
            .exactOptional(),
          Keep: z
            .array(z.string())
            .meta({
              description:
                'List of DICOM tags whose value must not be destroyed by the anonymization. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
            })
            .exactOptional(),
          KeepPrivateTags: z
            .boolean()
            .meta({
              description: 'Keep the private tags from the DICOM instances (defaults to `false`)',
            })
            .exactOptional(),
          KeepSource: z
            .boolean()
            .meta({
              description:
                'If set to `false`, instructs Orthanc to the remove original resources. By default, the original resources are kept in Orthanc.',
            })
            .exactOptional(),
          Permissive: z
            .boolean()
            .meta({
              description: 'If `true`, ignore errors during the individual steps of the job.',
            })
            .exactOptional(),
          Priority: z
            .number()
            .meta({
              description:
                'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
            })
            .exactOptional(),
          PrivateCreator: z
            .string()
            .meta({ description: 'The private creator to be used for private tags in `Replace`' })
            .exactOptional(),
          Remove: z
            .array(z.string())
            .meta({
              description:
                'List of additional tags to be removed from the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
            })
            .exactOptional(),
          Replace: z
            .object({})
            .meta({
              description:
                'Associative array to change the value of some DICOM tags in the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
            })
            .exactOptional(),
          Resources: z
            .array(z.string())
            .meta({
              description:
                'List of the Orthanc identifiers of the patients/studies/series/instances of interest.',
            })
            .exactOptional(),
          Synchronous: z
            .boolean()
            .meta({
              description:
                'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
            })
            .exactOptional(),
          Transcode: z
            .string()
            .meta({
              description:
                'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
            })
            .exactOptional(),
        })
        .meta({ description: '' }),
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
        .meta({
          description: 'The list of all the resources that have been created by this anonymization',
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolsBulkContent: t.procedure
    .input(
      z
        .object({
          Full: z
            .boolean()
            .meta({
              description:
                'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
            })
            .exactOptional(),
          Level: z
            .string()
            .meta({
              description:
                'This optional argument specifies the level of interest (can be `Patient`, `Study`, `Series` or `Instance`). Orthanc will loop over the items inside `Resources`, and explore upward or downward in the DICOM hierarchy in order to find the level of interest.',
            })
            .exactOptional(),
          Metadata: z
            .boolean()
            .meta({
              description:
                'If set to `true` (default value), the metadata associated with the resources will also be retrieved.',
            })
            .exactOptional(),
          Resources: z
            .array(z.string())
            .meta({
              description:
                'List of the Orthanc identifiers of the patients/studies/series/instances of interest.',
            })
            .exactOptional(),
          Short: z
            .boolean()
            .meta({ description: 'If set to `true`, report the DICOM tags in hexadecimal format' })
            .exactOptional(),
        })
        .meta({ description: '' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolsBulkDelete: t.procedure
    .input(
      z
        .object({
          Resources: z
            .array(z.string())
            .meta({
              description:
                'List of the Orthanc identifiers of the patients/studies/series/instances of interest.',
            })
            .exactOptional(),
        })
        .meta({ description: '' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolsBulkModify: t.procedure
    .input(
      z
        .object({
          Asynchronous: z
            .boolean()
            .meta({
              description:
                'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
            })
            .exactOptional(),
          Force: z
            .boolean()
            .meta({
              description:
                'Allow the modification of tags related to DICOM identifiers, at the risk of breaking the DICOM model of the real world',
            })
            .exactOptional(),
          Keep: z
            .array(z.string())
            .meta({
              description:
                'Keep the original value of the specified tags, to be chosen among the `StudyInstanceUID`, `SeriesInstanceUID` and `SOPInstanceUID` tags. Avoid this feature as much as possible, as this breaks the DICOM model of the real world.',
            })
            .exactOptional(),
          KeepSource: z
            .boolean()
            .meta({
              description:
                'If set to `false`, instructs Orthanc to the remove original resources. By default, the original resources are kept in Orthanc.',
            })
            .exactOptional(),
          Level: z
            .string()
            .meta({
              description:
                'Level of the modification (`Patient`, `Study`, `Series` or `Instance`). If absent, the level defaults to `Instance`, but is set to `Patient` if `PatientID` is modified, to `Study` if `StudyInstanceUID` is modified, or to `Series` if `SeriesInstancesUID` is modified. (new in Orthanc 1.9.7)',
            })
            .exactOptional(),
          Permissive: z
            .boolean()
            .meta({
              description: 'If `true`, ignore errors during the individual steps of the job.',
            })
            .exactOptional(),
          Priority: z
            .number()
            .meta({
              description:
                'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
            })
            .exactOptional(),
          PrivateCreator: z
            .string()
            .meta({ description: 'The private creator to be used for private tags in `Replace`' })
            .exactOptional(),
          Remove: z
            .array(z.string())
            .meta({
              description:
                'List of tags that must be removed from the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
            })
            .exactOptional(),
          RemovePrivateTags: z
            .boolean()
            .meta({
              description: 'Remove the private tags from the DICOM instances (defaults to `false`)',
            })
            .exactOptional(),
          Replace: z
            .object({})
            .meta({
              description:
                'Associative array to change the value of some DICOM tags in the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
            })
            .exactOptional(),
          Resources: z
            .array(z.string())
            .meta({
              description:
                'List of the Orthanc identifiers of the patients/studies/series/instances of interest.',
            })
            .exactOptional(),
          Synchronous: z
            .boolean()
            .meta({
              description:
                'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
            })
            .exactOptional(),
          Transcode: z
            .string()
            .meta({
              description:
                'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
            })
            .exactOptional(),
        })
        .meta({ description: '' }),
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
        .meta({
          description: 'The list of all the resources that have been altered by this modification',
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolsCreateArchive: t.procedure
    .input(
      z
        .object({
          Asynchronous: z
            .boolean()
            .meta({
              description:
                'If `true`, create the archive in asynchronous mode, which means that a job is submitted to create the archive in background.',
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
            .meta({ description: 'The list of Orthanc identifiers of interest.' })
            .exactOptional(),
          Synchronous: z
            .boolean()
            .meta({
              description:
                'If `true`, create the archive in synchronous mode, which means that the HTTP answer will directly contain the ZIP file. This is the default, easy behavior. However, if global configuration option "SynchronousZipStream" is set to "false", asynchronous transfers should be preferred for large amount of data, as the creation of the temporary file might lead to network timeouts.',
            })
            .exactOptional(),
          Transcode: z
            .string()
            .meta({
              description:
                'If present, the DICOM files in the archive will be transcoded to the provided transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
            })
            .exactOptional(),
        })
        .meta({ description: '' }),
    )
    .output(
      z
        .object({
          ID: z.string().meta({ description: 'Identifier of the job' }).exactOptional(),
          Path: z
            .string()
            .meta({ description: 'Path to access the job in the REST API' })
            .exactOptional(),
        })
        .meta({
          description:
            'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolsCreateDicom: t.procedure
    .input(
      z
        .object({
          Content: z
            .string()
            .meta({
              description:
                'This field can be used to embed an image (pixel data) or a PDF inside the created DICOM instance. The PNG image, the JPEG image or the PDF file must be provided using their [data URI scheme encoding](https://en.wikipedia.org/wiki/Data_URI_scheme). This field can possibly contain a JSON array, in which case a DICOM series is created containing one DICOM instance for each item in the `Content` field.',
            })
            .exactOptional(),
          Force: z
            .boolean()
            .meta({
              description:
                'Avoid the consistency checks for the DICOM tags that enforce the DICOM model of the real-world. You can notably use this flag if you need to manually set the tags `StudyInstanceUID`, `SeriesInstanceUID`, or `SOPInstanceUID`. Be careful with this feature.',
            })
            .exactOptional(),
          InterpretBinaryTags: z
            .boolean()
            .meta({
              description:
                'If some value in the `Tags` associative array is formatted according to some [data URI scheme encoding](https://en.wikipedia.org/wiki/Data_URI_scheme), whether this value is decoded to a binary value or kept as such (`true` by default)',
            })
            .exactOptional(),
          Parent: z
            .string()
            .meta({
              description:
                'If present, the newly created instance will be attached to the parent DICOM resource whose Orthanc identifier is contained in this field. The DICOM tags of the parent modules in the DICOM hierarchy will be automatically copied to the newly created instance.',
            })
            .exactOptional(),
          PrivateCreator: z
            .string()
            .meta({ description: 'The private creator to be used for private tags in `Tags`' })
            .exactOptional(),
          Tags: z
            .object({})
            .meta({
              description:
                'Associative array containing the tags of the new instance to be created',
            })
            .exactOptional(),
        })
        .meta({ description: '' }),
    )
    .output(
      z
        .object({
          ID: z
            .string()
            .meta({ description: 'Orthanc identifier of the newly created instance' })
            .exactOptional(),
          Path: z
            .string()
            .meta({ description: 'Path to access the instance in the REST API' })
            .exactOptional(),
        })
        .meta({ description: '' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolsCreateMedia: t.procedure
    .input(
      z
        .object({
          Asynchronous: z
            .boolean()
            .meta({
              description:
                'If `true`, create the archive in asynchronous mode, which means that a job is submitted to create the archive in background.',
            })
            .exactOptional(),
          Extended: z
            .boolean()
            .meta({
              description:
                'If `true`, will include additional tags such as `SeriesDescription`, leading to a so-called *extended DICOMDIR*. Default value is `false`.',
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
            .meta({ description: 'The list of Orthanc identifiers of interest.' })
            .exactOptional(),
          Synchronous: z
            .boolean()
            .meta({
              description:
                'If `true`, create the archive in synchronous mode, which means that the HTTP answer will directly contain the ZIP file. This is the default, easy behavior. However, if global configuration option "SynchronousZipStream" is set to "false", asynchronous transfers should be preferred for large amount of data, as the creation of the temporary file might lead to network timeouts.',
            })
            .exactOptional(),
          Transcode: z
            .string()
            .meta({
              description:
                'If present, the DICOM files in the archive will be transcoded to the provided transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
            })
            .exactOptional(),
        })
        .meta({ description: '' }),
    )
    .output(
      z
        .object({
          ID: z.string().meta({ description: 'Identifier of the job' }).exactOptional(),
          Path: z
            .string()
            .meta({ description: 'Path to access the job in the REST API' })
            .exactOptional(),
        })
        .meta({
          description:
            'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolsCreateMediaExtended: t.procedure
    .input(
      z
        .object({
          Asynchronous: z
            .boolean()
            .meta({
              description:
                'If `true`, create the archive in asynchronous mode, which means that a job is submitted to create the archive in background.',
            })
            .exactOptional(),
          Extended: z
            .boolean()
            .meta({
              description:
                'If `true`, will include additional tags such as `SeriesDescription`, leading to a so-called *extended DICOMDIR*. Default value is `true`.',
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
            .meta({ description: 'The list of Orthanc identifiers of interest.' })
            .exactOptional(),
          Synchronous: z
            .boolean()
            .meta({
              description:
                'If `true`, create the archive in synchronous mode, which means that the HTTP answer will directly contain the ZIP file. This is the default, easy behavior. However, if global configuration option "SynchronousZipStream" is set to "false", asynchronous transfers should be preferred for large amount of data, as the creation of the temporary file might lead to network timeouts.',
            })
            .exactOptional(),
          Transcode: z
            .string()
            .meta({
              description:
                'If present, the DICOM files in the archive will be transcoded to the provided transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
            })
            .exactOptional(),
        })
        .meta({ description: '' }),
    )
    .output(
      z
        .object({
          ID: z.string().meta({ description: 'Identifier of the job' }).exactOptional(),
          Path: z
            .string()
            .meta({ description: 'Path to access the job in the REST API' })
            .exactOptional(),
        })
        .meta({
          description:
            'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
        }),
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
      z
        .object({
          AET: z.string().meta({ description: 'AET of the remote DICOM modality' }).exactOptional(),
          CheckFind: z
            .boolean()
            .meta({
              description:
                'Issue a dummy C-FIND command after the C-GET SCU, in order to check whether the remote modality knows about Orthanc. This field defaults to the value of the `DicomEchoChecksFind` configuration option. New in Orthanc 1.8.1.',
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
          Timeout: z
            .number()
            .meta({ description: 'Timeout for the C-ECHO command, in seconds' })
            .exactOptional(),
          UseDicomTls: z
            .boolean()
            .meta({
              description:
                'Whether to use DICOM TLS in the SCU connection initiated by Orthanc (new in Orthanc 1.9.0)',
            })
            .exactOptional(),
        })
        .meta({ description: '' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolsExecuteScript: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postToolsFind: t.procedure
    .input(
      z
        .object({
          CaseSensitive: z
            .boolean()
            .meta({
              description:
                'Enable case-sensitive search for PN value representations (defaults to configuration option `CaseSensitivePN`)',
            })
            .exactOptional(),
          Expand: z
            .boolean()
            .meta({
              description:
                'Also retrieve the content of the matching resources, not only their Orthanc identifiers',
            })
            .exactOptional(),
          Full: z
            .boolean()
            .meta({
              description:
                'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
            })
            .exactOptional(),
          Level: z
            .string()
            .meta({
              description: 'Level of the query (`Patient`, `Study`, `Series` or `Instance`)',
            })
            .exactOptional(),
          Limit: z
            .number()
            .meta({ description: 'Limit the number of reported resources' })
            .exactOptional(),
          Query: z
            .object({})
            .meta({
              description:
                'Associative array containing the filter on the values of the DICOM tags',
            })
            .exactOptional(),
          RequestedTags: z
            .array(z.string())
            .meta({
              description:
                'A list of DICOM tags to include in the response (applicable only if "Expand" is set to true).  The tags requested tags are returned in the \'RequestedTags\' field in the response.  Note that, if you are requesting tags that are not listed in the Main Dicom Tags stored in DB, building the response might be slow since Orthanc will need to access the DICOM files.  If not specified, Orthanc will return all Main Dicom Tags to keep backward compatibility with Orthanc prior to 1.11.0.',
            })
            .exactOptional(),
          Short: z
            .boolean()
            .meta({ description: 'If set to `true`, report the DICOM tags in hexadecimal format' })
            .exactOptional(),
          Since: z
            .number()
            .meta({
              description:
                'Show only the resources since the provided index (in conjunction with `Limit`)',
            })
            .exactOptional(),
        })
        .meta({ description: '' }),
    )
    .output(
      z
        .any()
        .meta({
          description:
            'JSON array containing either the Orthanc identifiers, or detailed information about the reported resources (if `Expand` argument is `true`)',
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsGenerateUid: t.procedure.input(z.object({ level: z.string() })).query(() => {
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
      z
        .any()
        .meta({
          description:
            'JSON array containing a list of matching Orthanc resources, each item in the list corresponding to a JSON object with the fields `Type`, `ID` and `Path` identifying one DICOM resource that is stored by Orthanc',
        }),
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
      z
        .object({
          ReconstructFiles: z
            .boolean()
            .meta({
              description:
                "Also reconstruct the files of the resources (e.g: apply IngestTranscoding, StorageCompression). 'false' by default. (New in Orthanc 1.11.0)",
            })
            .exactOptional(),
        })
        .meta({ description: '' }),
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
