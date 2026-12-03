import { os } from '@orpc/server'
import * as z from 'zod'

export const getTools = os
  .route({
    method: 'GET',
    path: '/tools',
    tags: ['Other'],
    summary: 'List operations',
    description: 'List the available operations under URI `/tools/`',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolsAcceptedTransferSyntaxes = os
  .route({
    method: 'GET',
    path: '/tools/accepted-transfer-syntaxes',
    tags: ['System'],
    summary: 'Get accepted transfer syntaxes',
    description:
      'Get the list of UIDs of the DICOM transfer syntaxes that are accepted by Orthanc C-STORE SCP. This corresponds to the configuration options `AcceptedTransferSyntaxes` and `XXXTransferSyntaxAccepted`.',
  })
  .output(z.any().meta({ description: 'JSON array containing the transfer syntax UIDs' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putToolsAcceptedTransferSyntaxes = os
  .route({
    method: 'PUT',
    path: '/tools/accepted-transfer-syntaxes',
    tags: ['System'],
    summary: 'Set accepted transfer syntaxes',
    description: 'Set the DICOM transfer syntaxes that accepted by Orthanc C-STORE SCP',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolsBulkAnonymize = os
  .route({
    method: 'POST',
    path: '/tools/bulk-anonymize',
    tags: ['System'],
    summary: 'Anonymize a set of resources',
    description:
      'Start a job that will anonymize all the DICOM patients, studies, series or instances whose identifiers are provided in the `Resources` field.',
  })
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
          .meta({ description: 'If `true`, ignore errors during the individual steps of the job.' })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolsBulkContent = os
  .route({
    method: 'POST',
    path: '/tools/bulk-content',
    tags: ['System'],
    summary: 'Describe a set of resources',
    description:
      'Get the content all the DICOM patients, studies, series or instances whose identifiers are provided in the `Resources` field, in one single call.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolsBulkDelete = os
  .route({
    method: 'POST',
    path: '/tools/bulk-delete',
    tags: ['System'],
    summary: 'Delete a set of resources',
    description:
      'Delete all the DICOM patients, studies, series or instances whose identifiers are provided in the `Resources` field.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolsBulkModify = os
  .route({
    method: 'POST',
    path: '/tools/bulk-modify',
    tags: ['System'],
    summary: 'Modify a set of resources',
    description:
      'Start a job that will modify all the DICOM patients, studies, series or instances whose identifiers are provided in the `Resources` field.',
  })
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
          .meta({ description: 'If `true`, ignore errors during the individual steps of the job.' })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolsCreateArchive = os
  .route({
    method: 'POST',
    path: '/tools/create-archive',
    tags: ['System'],
    summary: 'Create ZIP archive',
    description:
      'Create a ZIP archive containing the DICOM resources (patients, studies, series, or instances) whose Orthanc identifiers are provided in the body',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolsCreateDicom = os
  .route({
    method: 'POST',
    path: '/tools/create-dicom',
    tags: ['System'],
    summary: 'Create one DICOM instance',
    description: 'Create one DICOM instance, and store it into Orthanc',
  })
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
            description: 'Associative array containing the tags of the new instance to be created',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolsCreateMedia = os
  .route({
    method: 'POST',
    path: '/tools/create-media',
    tags: ['System'],
    summary: 'Create DICOMDIR media',
    description:
      'Create a DICOMDIR media containing the DICOM resources (patients, studies, series, or instances) whose Orthanc identifiers are provided in the body',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolsCreateMediaExtended = os
  .route({
    method: 'POST',
    path: '/tools/create-media-extended',
    tags: ['System'],
    summary: 'Create DICOMDIR media',
    description:
      'Create a DICOMDIR media containing the DICOM resources (patients, studies, series, or instances) whose Orthanc identifiers are provided in the body',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolsDefaultEncoding = os
  .route({
    method: 'GET',
    path: '/tools/default-encoding',
    tags: ['System'],
    summary: 'Get default encoding',
    description:
      'Get the default encoding that is used by Orthanc if parsing a DICOM instance without the `SpecificCharacterEncoding` tag, or during C-FIND. This corresponds to the configuration option `DefaultEncoding`.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putToolsDefaultEncoding = os
  .route({
    method: 'PUT',
    path: '/tools/default-encoding',
    tags: ['System'],
    summary: 'Set default encoding',
    description:
      'Change the default encoding that is used by Orthanc if parsing a DICOM instance without the `SpecificCharacterEncoding` tag, or during C-FIND. This corresponds to the configuration option `DefaultEncoding`.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolsDicomConformance = os
  .route({
    method: 'GET',
    path: '/tools/dicom-conformance',
    tags: ['System'],
    summary: 'Get DICOM conformance',
    description: 'Get the DICOM conformance statement of Orthanc',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolsDicomEcho = os
  .route({
    method: 'POST',
    path: '/tools/dicom-echo',
    tags: ['System'],
    summary: 'Trigger C-ECHO SCU',
    description:
      'Trigger C-ECHO SCU command against a DICOM modality described in the POST body, without having to register the modality in some `/modalities/{id}` (new in Orthanc 1.8.1)',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolsExecuteScript = os
  .route({
    method: 'POST',
    path: '/tools/execute-script',
    tags: ['System'],
    summary: 'Execute Lua script',
    description:
      'Execute the provided Lua script by the Orthanc server. This is very insecure for Orthanc servers that are remotely accessible, cf. configuration option `ExecuteLuaEnabled`',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolsFind = os
  .route({
    method: 'POST',
    path: '/tools/find',
    tags: ['System'],
    summary: 'Look for local resources',
    description:
      'This URI can be used to perform a search on the content of the local Orthanc server, in a way that is similar to querying remote DICOM modalities using C-FIND SCU: https://book.orthanc-server.com/users/rest.html#performing-finds-within-orthanc',
  })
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
          .meta({ description: 'Level of the query (`Patient`, `Study`, `Series` or `Instance`)' })
          .exactOptional(),
        Limit: z
          .number()
          .meta({ description: 'Limit the number of reported resources' })
          .exactOptional(),
        Query: z
          .object({})
          .meta({
            description: 'Associative array containing the filter on the values of the DICOM tags',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolsGenerateUid = os
  .route({
    method: 'GET',
    path: '/tools/generate-uid',
    tags: ['System'],
    summary: 'Generate an identifier',
    description: 'Generate a random DICOM identifier',
  })
  .input(z.object({ level: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolsInvalidateTags = os
  .route({
    method: 'POST',
    path: '/tools/invalidate-tags',
    tags: ['System'],
    summary: 'Invalidate DICOM-as-JSON summaries',
    description:
      'Remove all the attachments of the type "DICOM-as-JSON" that are associated will all the DICOM instances stored in Orthanc. These summaries will be automatically re-created on the next access. This is notably useful after changes to the `Dictionary` configuration option. https://book.orthanc-server.com/faq/orthanc-storage.html#storage-area',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolsLogLevel = os
  .route({
    method: 'GET',
    path: '/tools/log-level',
    tags: ['Logs'],
    summary: 'Get main log level',
    description: 'Get the main log level of Orthanc',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putToolsLogLevel = os
  .route({
    method: 'PUT',
    path: '/tools/log-level',
    tags: ['Logs'],
    summary: 'Set main log level',
    description: 'Set the main log level of Orthanc',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolsLogLevelDicom = os
  .route({
    method: 'GET',
    path: '/tools/log-level-dicom',
    tags: ['Logs'],
    summary: 'Get log level for `dicom`',
    description: 'Get the log level of the log category `dicom`',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putToolsLogLevelDicom = os
  .route({
    method: 'PUT',
    path: '/tools/log-level-dicom',
    tags: ['Logs'],
    summary: 'Set log level for `dicom`',
    description: 'Set the log level of the log category `dicom`',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolsLogLevelGeneric = os
  .route({
    method: 'GET',
    path: '/tools/log-level-generic',
    tags: ['Logs'],
    summary: 'Get log level for `generic`',
    description: 'Get the log level of the log category `generic`',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putToolsLogLevelGeneric = os
  .route({
    method: 'PUT',
    path: '/tools/log-level-generic',
    tags: ['Logs'],
    summary: 'Set log level for `generic`',
    description: 'Set the log level of the log category `generic`',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolsLogLevelHttp = os
  .route({
    method: 'GET',
    path: '/tools/log-level-http',
    tags: ['Logs'],
    summary: 'Get log level for `http`',
    description: 'Get the log level of the log category `http`',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putToolsLogLevelHttp = os
  .route({
    method: 'PUT',
    path: '/tools/log-level-http',
    tags: ['Logs'],
    summary: 'Set log level for `http`',
    description: 'Set the log level of the log category `http`',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolsLogLevelJobs = os
  .route({
    method: 'GET',
    path: '/tools/log-level-jobs',
    tags: ['Logs'],
    summary: 'Get log level for `jobs`',
    description: 'Get the log level of the log category `jobs`',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putToolsLogLevelJobs = os
  .route({
    method: 'PUT',
    path: '/tools/log-level-jobs',
    tags: ['Logs'],
    summary: 'Set log level for `jobs`',
    description: 'Set the log level of the log category `jobs`',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolsLogLevelLua = os
  .route({
    method: 'GET',
    path: '/tools/log-level-lua',
    tags: ['Logs'],
    summary: 'Get log level for `lua`',
    description: 'Get the log level of the log category `lua`',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putToolsLogLevelLua = os
  .route({
    method: 'PUT',
    path: '/tools/log-level-lua',
    tags: ['Logs'],
    summary: 'Set log level for `lua`',
    description: 'Set the log level of the log category `lua`',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolsLogLevelPlugins = os
  .route({
    method: 'GET',
    path: '/tools/log-level-plugins',
    tags: ['Logs'],
    summary: 'Get log level for `plugins`',
    description: 'Get the log level of the log category `plugins`',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putToolsLogLevelPlugins = os
  .route({
    method: 'PUT',
    path: '/tools/log-level-plugins',
    tags: ['Logs'],
    summary: 'Set log level for `plugins`',
    description: 'Set the log level of the log category `plugins`',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolsLogLevelSqlite = os
  .route({
    method: 'GET',
    path: '/tools/log-level-sqlite',
    tags: ['Logs'],
    summary: 'Get log level for `sqlite`',
    description: 'Get the log level of the log category `sqlite`',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putToolsLogLevelSqlite = os
  .route({
    method: 'PUT',
    path: '/tools/log-level-sqlite',
    tags: ['Logs'],
    summary: 'Set log level for `sqlite`',
    description: 'Set the log level of the log category `sqlite`',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolsLookup = os
  .route({
    method: 'POST',
    path: '/tools/lookup',
    tags: ['System'],
    summary: 'Look for DICOM identifiers',
    description:
      'This URI can be used to convert one DICOM identifier to a list of matching Orthanc resources',
  })
  .output(
    z
      .any()
      .meta({
        description:
          'JSON array containing a list of matching Orthanc resources, each item in the list corresponding to a JSON object with the fields `Type`, `ID` and `Path` identifying one DICOM resource that is stored by Orthanc',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolsMetrics = os
  .route({
    method: 'GET',
    path: '/tools/metrics',
    tags: ['System'],
    summary: 'Are metrics collected?',
    description:
      'Returns a Boolean specifying whether Prometheus metrics are collected and exposed at `/tools/metrics-prometheus`',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putToolsMetrics = os
  .route({
    method: 'PUT',
    path: '/tools/metrics',
    tags: ['System'],
    summary: 'Enable collection of metrics',
    description:
      'Enable or disable the collection and publication of metrics at `/tools/metrics-prometheus`',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolsMetricsPrometheus = os
  .route({
    method: 'GET',
    path: '/tools/metrics-prometheus',
    tags: ['System'],
    summary: 'Get usage metrics',
    description:
      'Get usage metrics of Orthanc in the Prometheus file format (OpenMetrics): https://book.orthanc-server.com/users/advanced-rest.html#instrumentation-with-prometheus',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolsNow = os
  .route({
    method: 'GET',
    path: '/tools/now',
    tags: ['System'],
    summary: 'Get UTC time',
    description: 'Get UTC time',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolsNowLocal = os
  .route({
    method: 'GET',
    path: '/tools/now-local',
    tags: ['System'],
    summary: 'Get local time',
    description: 'Get local time',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolsReconstruct = os
  .route({
    method: 'POST',
    path: '/tools/reconstruct',
    tags: ['System'],
    summary: 'Reconstruct all the index',
    description:
      'Reconstruct the index of all the tags of all the DICOM instances that are stored in Orthanc. This is notably useful after the deletion of resources whose children resources have inconsistent values with their sibling resources. Beware that this is a highly time-consuming operation, as all the DICOM instances will be parsed again, and as all the Orthanc index will be regenerated. If you have a large database to process, it is advised to use the Housekeeper plugin to perform this action resource by resource',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolsReset = os
  .route({
    method: 'POST',
    path: '/tools/reset',
    tags: ['System'],
    summary: 'Restart Orthanc',
    description: 'Restart Orthanc',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolsShutdown = os
  .route({
    method: 'POST',
    path: '/tools/shutdown',
    tags: ['System'],
    summary: 'Shutdown Orthanc',
    description: 'Shutdown Orthanc',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolsUnknownSopClassAccepted = os
  .route({
    method: 'GET',
    path: '/tools/unknown-sop-class-accepted',
    tags: ['System'],
    summary: 'Is unknown SOP class accepted?',
    description: 'Shall Orthanc C-STORE SCP accept DICOM instances with an unknown SOP class UID?',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putToolsUnknownSopClassAccepted = os
  .route({
    method: 'PUT',
    path: '/tools/unknown-sop-class-accepted',
    tags: ['System'],
    summary: 'Set unknown SOP class accepted',
    description:
      'Set whether Orthanc C-STORE SCP should accept DICOM instances with an unknown SOP class UID',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
