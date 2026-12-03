import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const patientsRouter = t.router({
  getPatients: t.procedure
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
            'JSON array containing either the Orthanc identifiers, or detailed information about the reported patients (if `expand` argument is provided)',
          jsonSchemaExamples: [
            [
              '0946fcb6-cf12ab43-bad958c1-bf057ad5-0fc6f54c',
              'da39a3ee-5e6b4b0d-3255bfef-95601890-afd80709',
            ],
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPatientsId: t.procedure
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
          description: 'Information about the DICOM patient',
          jsonSchemaExamples: [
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePatientsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPatientsIdAnonymize: t.procedure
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
  getPatientsIdArchive: t.procedure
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
  postPatientsIdArchive: t.procedure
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
  getPatientsIdAttachments: t.procedure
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
  getPatientsIdAttachmentsName: t.procedure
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
  putPatientsIdAttachmentsName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({ description: 'Empty JSON object in the case of a success' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePatientsIdAttachmentsName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPatientsIdAttachmentsNameCompress: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPatientsIdAttachmentsNameCompressedData: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPatientsIdAttachmentsNameCompressedMd5: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPatientsIdAttachmentsNameCompressedSize: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPatientsIdAttachmentsNameData: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPatientsIdAttachmentsNameInfo: t.procedure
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
  getPatientsIdAttachmentsNameIsCompressed: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPatientsIdAttachmentsNameMd5: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPatientsIdAttachmentsNameSize: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPatientsIdAttachmentsNameUncompress: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPatientsIdAttachmentsNameVerifyMd5: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({ description: 'On success, a valid JSON object is returned' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPatientsIdInstances: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPatientsIdInstancesTags: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPatientsIdMedia: t.procedure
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
  postPatientsIdMedia: t.procedure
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
  getPatientsIdMetadata: t.procedure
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
  getPatientsIdMetadataName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPatientsIdMetadataName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePatientsIdMetadataName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPatientsIdModify: t.procedure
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
  getPatientsIdModule: t.procedure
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
          description: 'Information about the DICOM patient',
          jsonSchemaExamples: [
            {
              '0010,0010': { Name: 'PatientName', Type: 'String', Value: 'INCISIX' },
              '0010,0020': { Name: 'PatientID', Type: 'String', Value: 'SOtNwu' },
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPatientsIdProtected: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPatientsIdProtected: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPatientsIdReconstruct: t.procedure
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
  getPatientsIdSeries: t.procedure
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
          description: 'JSON array containing information about the child DICOM series',
          jsonSchemaExamples: [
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPatientsIdSharedTags: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPatientsIdStatistics: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CountInstances: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Number of child instances within this patient',
            }),
          ),
          CountSeries: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Number of child series within this patient' }),
          ),
          CountStudies: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Number of child studies within this patient' }),
          ),
          DicomDiskSize: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Size on the disk of the DICOM instances associated with the patient, expressed in bytes',
            }),
          ),
          DicomDiskSizeMB: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Size on the disk of the DICOM instances associated with the patient, expressed in megabytes (MB)',
            }),
          ),
          DicomUncompressedSize: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Size on the disk of the uncompressed DICOM instances associated with the patient, expressed in bytes',
            }),
          ),
          DicomUncompressedSizeMB: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Size on the disk of the uncompressed DICOM instances associated with the patient, expressed in megabytes (MB)',
            }),
          ),
          DiskSize: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Size of the patient on the disk in bytes, expressed as a string for 64bit compatibility with JSON',
            }),
          ),
          DiskSizeMB: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Size of the patient on the disk, expressed in megabytes (MB)',
            }),
          ),
          UncompressedSize: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Size of the patient after decompression in bytes, expressed as a string for 64bit compatibility with JSON',
            }),
          ),
          UncompressedSizeMB: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Size of the patient after decompression, expressed in megabytes (MB). This is different from `DiskSizeMB` iff `StorageCompression` is `true`.',
            }),
          ),
        }).annotate({
          description: '',
          jsonSchemaExamples: [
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPatientsIdStudies: t.procedure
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
          description: 'JSON array containing information about the child DICOM studies',
          jsonSchemaExamples: [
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
