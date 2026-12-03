import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const seriesRouter = t.router({
  getSeries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(Schema.String),
          full: Schema.optionalKey(Schema.Boolean),
          limit: Schema.optionalKey(Schema.Number),
          requestedTags: Schema.optionalKey(Schema.String),
          short: Schema.optionalKey(Schema.Boolean),
          since: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description:
            'JSON array containing either the Orthanc identifiers, or detailed information about the reported series (if `expand` argument is provided)',
          jsonSchemaExamples: [
            [
              '318603c5-03e8cffc-a82b6ee1-3ccd3c1e-18d7e3bb',
              '7124dba7-09803f33-98b73826-33f14632-ea842d29',
            ],
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          full: Schema.optionalKey(Schema.Boolean),
          requestedTags: Schema.optionalKey(Schema.String),
          short: Schema.optionalKey(Schema.Boolean),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description: 'Information about the DICOM series',
          jsonSchemaExamples: [
            {
              ExpectedNumberOfInstances: null,
              ID: '37836232-d13a2350-fa1dedc5-962b31aa-010f8e52',
              Instances: ['6582b1c0-292ad5ab-ba0f088f-f7a1766f-9a29a54f'],
              IsStable: true,
              LastUpdate: '20180414T091542',
              MainDicomTags: {
                ImageOrientationPatient: '0\\1\\0\\0\\0\\-1',
                Manufacturer: 'Philips',
                Modality: 'CT',
                PerformedProcedureStepDescription: 'CT2 tête, face, sinus',
                ProtocolName: 'COU 2 mm/Neck/Sv',
                SeriesInstanceUID: '1.2.840.113704.1.111.5692.1127828999.2',
                SeriesNumber: '2276',
                StationName: 'ctrad',
              },
              ParentStudy: '49974143-ec23cb52-6b2a1c46-14d5daa0-0822ce1a',
              Status: 'Unknown',
              Type: 'Series',
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSeriesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSeriesIdAnonymize: t.procedure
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
  getSeriesIdArchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filename: Schema.optionalKey(Schema.String),
          transcode: Schema.optionalKey(Schema.String),
          id: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSeriesIdArchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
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
        }),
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
  getSeriesIdAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ full: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description: 'JSON array containing the names of the attachments',
          jsonSchemaExamples: [[]],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdAttachmentsName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description: 'List of the available operations',
          jsonSchemaExamples: [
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSeriesIdAttachmentsName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({ description: 'Empty JSON object in the case of a success' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSeriesIdAttachmentsName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSeriesIdAttachmentsNameCompress: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdAttachmentsNameCompressedData: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdAttachmentsNameCompressedMd5: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdAttachmentsNameCompressedSize: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdAttachmentsNameData: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdAttachmentsNameInfo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description: 'JSON object containing the information about the attachment',
          jsonSchemaExamples: [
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdAttachmentsNameIsCompressed: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdAttachmentsNameMd5: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdAttachmentsNameSize: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSeriesIdAttachmentsNameUncompress: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSeriesIdAttachmentsNameVerifyMd5: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({ description: 'On success, a valid JSON object is returned' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdInstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          full: Schema.optionalKey(Schema.Boolean),
          requestedTags: Schema.optionalKey(Schema.String),
          short: Schema.optionalKey(Schema.Boolean),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description: 'JSON array containing information about the child DICOM instances',
          jsonSchemaExamples: [
            [
              {
                FileSize: 368852,
                FileUuid: '9016272a-ee8c-41b2-afc6-dcfe06dd3be8',
                ID: '6582b1c0-292ad5ab-ba0f088f-f7a1766f-9a29a54f',
                IndexInSeries: 1,
                MainDicomTags: {
                  ImagePositionPatient: '0\\-159\\-425.915649',
                  InstanceCreationDate: '20050927',
                  InstanceCreationTime: '155030.000000',
                  InstanceNumber: '1',
                  SOPInstanceUID: '1.2.840.113704.7.1.1.6632.1127829031.2',
                },
                '{...}': '...',
              },
            ],
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdInstancesTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ignore-length': Schema.optionalKey(Schema.Array(Schema.String)),
          short: Schema.optionalKey(Schema.Boolean),
          simplify: Schema.optionalKey(Schema.Boolean),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description:
            'JSON object associating the Orthanc identifiers of the instances, with the values of their DICOM tags',
          jsonSchemaExamples: [
            {
              '6582b1c0-292ad5ab-ba0f088f-f7a1766f-9a29a54f': {
                '0008,0005': { Name: 'SpecificCharacterSet', Type: 'String', Value: 'ISO_IR 100' },
                '0008,0008': {
                  Name: 'ImageType',
                  Type: 'String',
                  Value: 'ORIGINAL\\PRIMARY\\LOCALIZER\\ES',
                },
                '0008,0012': { Name: 'InstanceCreationDate', Type: 'String', Value: '20050927' },
                '0008,0013': {
                  Name: 'InstanceCreationTime',
                  Type: 'String',
                  Value: '155030.000000',
                },
                '0008,0016': {
                  Name: 'SOPClassUID',
                  Type: 'String',
                  Value: '1.2.840.10008.5.1.4.1.1.2',
                },
                '{...}': '...',
              },
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdMedia: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          extended: Schema.optionalKey(Schema.String),
          filename: Schema.optionalKey(Schema.String),
          transcode: Schema.optionalKey(Schema.String),
          id: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSeriesIdMedia: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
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
        }),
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
  getSeriesIdMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ expand: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description:
            'JSON array containing the names of the available metadata, or JSON associative array mapping metadata to their values (if `expand` argument is provided)',
          jsonSchemaExamples: [['LastUpdate']],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdMetadataName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSeriesIdMetadataName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSeriesIdMetadataName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSeriesIdModify: t.procedure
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
  getSeriesIdModule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ignore-length': Schema.optionalKey(Schema.Array(Schema.String)),
          short: Schema.optionalKey(Schema.Boolean),
          simplify: Schema.optionalKey(Schema.Boolean),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description: 'Information about the DICOM series',
          jsonSchemaExamples: [
            {
              '0008,0060': { Name: 'Modality', Type: 'String', Value: 'CT' },
              '0008,1111': {
                Name: 'ReferencedPerformedProcedureStepSequence',
                Type: 'Sequence',
                Value: [
                  {
                    '0008,1150': {
                      Name: 'ReferencedSOPClassUID',
                      Type: 'String',
                      Value: '1.2.840.10008.3.1.2.3.3',
                    },
                    '0008,1155': {
                      Name: 'ReferencedSOPInstanceUID',
                      Type: 'String',
                      Value: '1.2.840.113704.1.111.4496.1127828841.54',
                    },
                  },
                ],
              },
              '0018,1030': { Name: 'ProtocolName', Type: 'String', Value: 'COU 2 mm/Neck/Sv' },
              '0018,5100': { Name: 'PatientPosition', Type: 'String', Value: 'HFS' },
              '0020,000e': {
                Name: 'SeriesInstanceUID',
                Type: 'String',
                Value: '1.2.840.113704.1.111.5692.1127828999.2',
              },
              '0020,0011': { Name: 'SeriesNumber', Type: 'String', Value: '2276' },
              '0040,0253': {
                Name: 'PerformedProcedureStepID',
                Type: 'String',
                Value: 'A10011234815',
              },
              '0040,0254': {
                Name: 'PerformedProcedureStepDescription',
                Type: 'String',
                Value: 'CT2 tête, face, sinus',
              },
              '0040,0260': {
                Name: 'PerformedProtocolCodeSequence',
                Type: 'Sequence',
                Value: [
                  {
                    '0008,0100': { Name: 'CodeValue', Type: 'String', Value: 'CTTETE' },
                    '0008,0102': {
                      Name: 'CodingSchemeDesignator',
                      Type: 'String',
                      Value: 'XPLORE',
                    },
                    '0008,0104': {
                      Name: 'CodeMeaning',
                      Type: 'String',
                      Value: 'CT2 tête, face, sinus',
                    },
                  },
                ],
              },
              '0040,0275': {
                Name: 'RequestAttributesSequence',
                Type: 'Sequence',
                Value: [
                  {
                    '0040,0007': {
                      Name: 'ScheduledProcedureStepDescription',
                      Type: 'String',
                      Value: 'CT2 tête, face, sinus',
                    },
                    '0040,0008': {
                      Name: 'ScheduledProtocolCodeSequence',
                      Type: 'Sequence',
                      Value: [
                        {
                          '0008,0100': { Name: 'CodeValue', Type: 'String', Value: 'CTTETE' },
                          '0008,0102': {
                            Name: 'CodingSchemeDesignator',
                            Type: 'String',
                            Value: 'XPLORE',
                          },
                          '0008,0104': {
                            Name: 'CodeMeaning',
                            Type: 'String',
                            Value: 'CT2 TÊTE, FACE, SINUS',
                          },
                        },
                      ],
                    },
                    '0040,0009': {
                      Name: 'ScheduledProcedureStepID',
                      Type: 'String',
                      Value: 'A10011234815',
                    },
                    '0040,1001': {
                      Name: 'RequestedProcedureID',
                      Type: 'String',
                      Value: 'A10011234814',
                    },
                  },
                ],
              },
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdNumpy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          compress: Schema.optionalKey(Schema.Boolean),
          rescale: Schema.optionalKey(Schema.Boolean),
          id: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdOrderedSlices: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Dicom: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Ordered list of paths to DICOM instances',
            }),
          ),
          Slices: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Ordered list of paths to frames. It is recommended to use this field, as it is also valid in the case of multiframe images.',
            }),
          ),
          SlicesShort: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description: 'Same information as the `Slices` field, but in a compact form',
            }),
          ),
          Type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Can be `Volume` (for 3D volumes) or `Sequence` (notably for cine images)',
            }),
          ),
        }).annotate({
          description: '',
          jsonSchemaExamples: [
            {
              Dicom: [
                '/instances/fa1fc64f-e7a051a7-c1233b31-e19bca08-54629531/file',
                '/instances/f5701efb-98170697-404d15f6-59baf69e-4e8ddfae/file',
                '/instances/3b2a215c-2560d4b0-e3730c07-87d3fa7d-3fef44ed/file',
                '/instances/6059d07c-02ae8c74-9436dc7c-007b4d5d-4c770a30/file',
                '/instances/99264275-213c3190-73251bdc-97ccfdb4-1f9656d9/file',
                '/instances/40df6ac1-5ec86316-035ff3c1-07e5c8a8-f6cbd37c/file',
                '/instances/08ff3a1a-c8fb57d9-4e24d9cb-2ed22b80-0ff7461e/file',
                '/instances/6fe353dd-544ce7af-58ce22dd-ab67370c-873330fc/file',
                '/instances/3ad70bbe-bc51faff-860461d2-44745ccf-0ebbbbc8/file',
                '/instances/9058e01a-31a7d982-1691e575-a8607d94-29a9aaca/file',
                '...',
              ],
              Slices: [
                '/instances/fa1fc64f-e7a051a7-c1233b31-e19bca08-54629531/frames/0',
                '/instances/f5701efb-98170697-404d15f6-59baf69e-4e8ddfae/frames/0',
                '/instances/3b2a215c-2560d4b0-e3730c07-87d3fa7d-3fef44ed/frames/0',
                '/instances/6059d07c-02ae8c74-9436dc7c-007b4d5d-4c770a30/frames/0',
                '/instances/99264275-213c3190-73251bdc-97ccfdb4-1f9656d9/frames/0',
                '/instances/40df6ac1-5ec86316-035ff3c1-07e5c8a8-f6cbd37c/frames/0',
                '/instances/08ff3a1a-c8fb57d9-4e24d9cb-2ed22b80-0ff7461e/frames/0',
                '/instances/6fe353dd-544ce7af-58ce22dd-ab67370c-873330fc/frames/0',
                '/instances/3ad70bbe-bc51faff-860461d2-44745ccf-0ebbbbc8/frames/0',
                '/instances/9058e01a-31a7d982-1691e575-a8607d94-29a9aaca/frames/0',
                '...',
              ],
              SlicesShort: [
                ['fa1fc64f-e7a051a7-c1233b31-e19bca08-54629531', 0, 1],
                ['f5701efb-98170697-404d15f6-59baf69e-4e8ddfae', 0, 1],
                ['3b2a215c-2560d4b0-e3730c07-87d3fa7d-3fef44ed', 0, 1],
                ['6059d07c-02ae8c74-9436dc7c-007b4d5d-4c770a30', 0, 1],
                ['99264275-213c3190-73251bdc-97ccfdb4-1f9656d9', 0, 1],
                ['40df6ac1-5ec86316-035ff3c1-07e5c8a8-f6cbd37c', 0, 1],
                ['08ff3a1a-c8fb57d9-4e24d9cb-2ed22b80-0ff7461e', 0, 1],
                ['6fe353dd-544ce7af-58ce22dd-ab67370c-873330fc', 0, 1],
                ['3ad70bbe-bc51faff-860461d2-44745ccf-0ebbbbc8', 0, 1],
                ['9058e01a-31a7d982-1691e575-a8607d94-29a9aaca', 0, 1],
                '...',
              ],
              Type: 'Volume',
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdPatient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          full: Schema.optionalKey(Schema.Boolean),
          requestedTags: Schema.optionalKey(Schema.String),
          short: Schema.optionalKey(Schema.Boolean),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description: 'Information about the parent DICOM patient',
          jsonSchemaExamples: [
            {
              ID: '2f74083e-9b042648-10edac14-b26950f8-f82ec3a0',
              IsStable: true,
              LastUpdate: '20180414T091601',
              MainDicomTags: {
                PatientBirthDate: '19910101',
                PatientID: 'Vafk,T,6',
                PatientName: 'PHENIX',
                PatientSex: '',
              },
              Studies: ['49974143-ec23cb52-6b2a1c46-14d5daa0-0822ce1a'],
              Type: 'Patient',
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSeriesIdReconstruct: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          ReconstructFiles: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Also reconstruct the files of the resources (e.g: apply IngestTranscoding, StorageCompression). 'false' by default. (New in Orthanc 1.11.0)",
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdSharedTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          short: Schema.optionalKey(Schema.Boolean),
          simplify: Schema.optionalKey(Schema.Boolean),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description: 'JSON object containing the values of the DICOM tags',
          jsonSchemaExamples: [
            {
              '0008,0005': { Name: 'SpecificCharacterSet', Type: 'String', Value: 'ISO_IR 100' },
              '0008,0008': {
                Name: 'ImageType',
                Type: 'String',
                Value: 'ORIGINAL\\PRIMARY\\LOCALIZER\\ES',
              },
              '0008,0012': { Name: 'InstanceCreationDate', Type: 'String', Value: '20050927' },
              '0008,0013': { Name: 'InstanceCreationTime', Type: 'String', Value: '155030.000000' },
              '0008,0016': {
                Name: 'SOPClassUID',
                Type: 'String',
                Value: '1.2.840.10008.5.1.4.1.1.2',
              },
              '{...}': '...',
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdStatistics: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CountInstances: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Number of child instances within this series' }),
          ),
          DicomDiskSize: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Size on the disk of the DICOM instances associated with the series, expressed in bytes',
            }),
          ),
          DicomDiskSizeMB: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Size on the disk of the DICOM instances associated with the series, expressed in megabytes (MB)',
            }),
          ),
          DicomUncompressedSize: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Size on the disk of the uncompressed DICOM instances associated with the series, expressed in bytes',
            }),
          ),
          DicomUncompressedSizeMB: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Size on the disk of the uncompressed DICOM instances associated with the series, expressed in megabytes (MB)',
            }),
          ),
          DiskSize: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Size of the series on the disk in bytes, expressed as a string for 64bit compatibility with JSON',
            }),
          ),
          DiskSizeMB: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Size of the series on the disk, expressed in megabytes (MB)',
            }),
          ),
          UncompressedSize: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Size of the series after decompression in bytes, expressed as a string for 64bit compatibility with JSON',
            }),
          ),
          UncompressedSizeMB: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Size of the series after decompression, expressed in megabytes (MB). This is different from `DiskSizeMB` iff `StorageCompression` is `true`.',
            }),
          ),
        }).annotate({
          description: '',
          jsonSchemaExamples: [
            {
              CountInstances: 1,
              DicomDiskSize: '368852',
              DicomDiskSizeMB: 0,
              DicomUncompressedSize: '368852',
              DicomUncompressedSizeMB: 0,
              DiskSize: '381000',
              DiskSizeMB: 0,
              UncompressedSize: '381000',
              UncompressedSizeMB: 0,
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdStudy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          full: Schema.optionalKey(Schema.Boolean),
          requestedTags: Schema.optionalKey(Schema.String),
          short: Schema.optionalKey(Schema.Boolean),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description: 'Information about the parent DICOM study',
          jsonSchemaExamples: [
            {
              ID: '49974143-ec23cb52-6b2a1c46-14d5daa0-0822ce1a',
              IsStable: true,
              LastUpdate: '20180414T091601',
              MainDicomTags: {
                AccessionNumber: 'A10011234814',
                InstitutionName: 'HUG',
                ReferringPhysicianName: 'CHIR-PED^CHIR-PE',
                RequestedProcedureDescription: 'CT2 TÊTE, FACE, SINUS',
                RequestingPhysician: 'KOHLER^Romain',
                StudyDate: '20050927',
                StudyDescription: 'CT2 tête, face, sinus',
                StudyID: '1361',
                StudyInstanceUID: '2.16.840.1.113669.632.20.1211.10000098591',
                StudyTime: '154952.000000',
              },
              ParentPatient: '2f74083e-9b042648-10edac14-b26950f8-f82ec3a0',
              PatientMainDicomTags: {
                PatientBirthDate: '19910101',
                PatientID: 'Vafk,T,6',
                PatientName: 'PHENIX',
                PatientSex: '',
              },
              Series: [
                '37836232-d13a2350-fa1dedc5-962b31aa-010f8e52',
                '7696013f-4c89c563-2b071693-5d1f97f6-f8ab232d',
                '17cc7e52-4f1a3e4d-9182f727-56e9cc71-c037892f',
              ],
              Type: 'Study',
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
