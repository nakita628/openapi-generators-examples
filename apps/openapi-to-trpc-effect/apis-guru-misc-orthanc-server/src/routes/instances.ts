import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const instancesRouter = t.router({
  getInstances: t.procedure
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
            'JSON array containing either the Orthanc identifiers, or detailed information about the reported instances (if `expand` argument is provided)',
          jsonSchemaExamples: [
            [
              '055bfbaf-2aae936c-82ed5a9a-9267f8b7-416a4000',
              '62dc1ec1-9fc2dd9d-aa66eae1-0db608b1-e17f8ce8',
            ],
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstances: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.optionalKey(
            Schema.String.annotate({ description: 'Orthanc identifier of the new instance' }),
          ),
          ParentPatient: Schema.optionalKey(
            Schema.String.annotate({ description: 'Orthanc identifier of the parent patient' }),
          ),
          ParentSeries: Schema.optionalKey(
            Schema.String.annotate({ description: 'Orthanc identifier of the parent series' }),
          ),
          ParentStudy: Schema.optionalKey(
            Schema.String.annotate({ description: 'Orthanc identifier of the parent study' }),
          ),
          Path: Schema.optionalKey(
            Schema.String.annotate({ description: 'Path to the new instance in the REST API' }),
          ),
          Status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Can be `Success`, `AlreadyStored`, `Failure`, or `FilteredOut` (removed by some `NewInstanceFilter`)',
            }),
          ),
        }).annotate({
          description:
            'Information about the uploaded instance, or list of information for each uploaded instance in the case of ZIP archive',
          jsonSchemaExamples: [
            {
              ID: '19816330-cb02e1cf-df3a8fe8-bf510623-ccefe9f5',
              ParentPatient: 'ef9d77db-eb3b2bef-9b31fd3e-bf42ae46-dbdb0cc3',
              ParentSeries: '3774320f-ccda46d8-69ee8641-9e791cbf-3ecbbcc6',
              ParentStudy: '66c8e41e-ac3a9029-0b85e42a-8195ee0a-92c2e62e',
              Path: '/instances/19816330-cb02e1cf-df3a8fe8-bf510623-ccefe9f5',
              Status: 'Success',
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesId: t.procedure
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
          description: 'Information about the DICOM instance',
          jsonSchemaExamples: [
            {
              FileSize: 526744,
              FileUuid: 'dc031d9e-ef02-4871-821f-ffe445deb7c2',
              ID: 'd94d9a03-3003b047-a4affc69-322313b2-680530a2',
              IndexInSeries: 155,
              MainDicomTags: {
                AcquisitionNumber: '4',
                ImageOrientationPatient: '1\\0\\0\\0\\1\\0',
                ImagePositionPatient: '-249.51171875\\-458.51171875\\314',
                InstanceCreationDate: '20151217',
                InstanceCreationTime: '125204.215000',
                InstanceNumber: '155',
                SOPInstanceUID: '1.3.6.1.4.1.14519.5.2.1.2193.7172.168997935789297163075628247666',
              },
              ParentSeries: '52f4cb90-29d1d1a2-2ca34edd-4b8851fc-8cb269f2',
              Type: 'Instance',
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstancesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstancesIdAnonymize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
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
          Transcode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ full: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description: 'JSON array containing the names of the attachments',
          jsonSchemaExamples: [['dicom', 'dicom-as-json']],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdAttachmentsName: t.procedure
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
  putInstancesIdAttachmentsName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({ description: 'Empty JSON object in the case of a success' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstancesIdAttachmentsName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstancesIdAttachmentsNameCompress: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdAttachmentsNameCompressedData: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdAttachmentsNameCompressedMd5: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdAttachmentsNameCompressedSize: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdAttachmentsNameData: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdAttachmentsNameInfo: t.procedure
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
  getInstancesIdAttachmentsNameIsCompressed: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdAttachmentsNameMd5: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdAttachmentsNameSize: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstancesIdAttachmentsNameUncompress: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstancesIdAttachmentsNameVerifyMd5: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({ description: 'On success, a valid JSON object is returned' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdContent: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ '...': Schema.String, id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstancesIdExport: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdFile: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({ description: 'The DICOM instance, in DICOMweb JSON format' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdFrames: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description: 'The list of the indices of the available frames',
          jsonSchemaExamples: [[0]],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdFramesFrame: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ frame: Schema.String, id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description: 'List of the available operations',
          jsonSchemaExamples: [
            [
              'image-int16',
              'image-uint16',
              'image-uint8',
              'matlab',
              'numpy',
              'preview',
              'raw',
              'raw.gz',
              'rendered',
            ],
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdFramesFrameImageInt16: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quality: Schema.optionalKey(Schema.Number),
          returnUnsupportedImage: Schema.optionalKey(Schema.Boolean),
          frame: Schema.Number,
          id: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdFramesFrameImageUint16: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quality: Schema.optionalKey(Schema.Number),
          returnUnsupportedImage: Schema.optionalKey(Schema.Boolean),
          frame: Schema.Number,
          id: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdFramesFrameImageUint8: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quality: Schema.optionalKey(Schema.Number),
          returnUnsupportedImage: Schema.optionalKey(Schema.Boolean),
          frame: Schema.Number,
          id: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdFramesFrameMatlab: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ frame: Schema.Number, id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdFramesFrameNumpy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          compress: Schema.optionalKey(Schema.Boolean),
          rescale: Schema.optionalKey(Schema.Boolean),
          frame: Schema.Number,
          id: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdFramesFramePreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quality: Schema.optionalKey(Schema.Number),
          returnUnsupportedImage: Schema.optionalKey(Schema.Boolean),
          frame: Schema.Number,
          id: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdFramesFrameRaw: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ frame: Schema.Number, id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdFramesFrameRawGz: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ frame: Schema.Number, id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdFramesFrameRendered: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          height: Schema.optionalKey(Schema.Number),
          quality: Schema.optionalKey(Schema.Number),
          returnUnsupportedImage: Schema.optionalKey(Schema.Boolean),
          smooth: Schema.optionalKey(Schema.Boolean),
          width: Schema.optionalKey(Schema.Number),
          'window-center': Schema.optionalKey(Schema.Number),
          'window-width': Schema.optionalKey(Schema.Number),
          frame: Schema.Number,
          id: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdHeader: t.procedure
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
          description: 'JSON object containing the DICOM tags and their associated value',
          jsonSchemaExamples: [
            {
              '0002,0000': { Name: 'FileMetaInformationGroupLength', Type: 'String', Value: '202' },
              '0002,0002': {
                Name: 'MediaStorageSOPClassUID',
                Type: 'String',
                Value: '1.2.840.10008.5.1.4.1.1.2',
              },
              '0002,0003': {
                Name: 'MediaStorageSOPInstanceUID',
                Type: 'String',
                Value: '1.3.12.2.1107.5.1.4.54693.30000006100507010800000005269',
              },
              '0002,0010': {
                Name: 'TransferSyntaxUID',
                Type: 'String',
                Value: '1.2.840.10008.1.2.1',
              },
              '0002,0012': {
                Name: 'ImplementationClassUID',
                Type: 'String',
                Value: '1.3.6.1.4.1.19291.2.1',
              },
              '0002,0013': {
                Name: 'ImplementationVersionName',
                Type: 'String',
                Value: 'OSIRIX001',
              },
              '0002,0016': {
                Name: 'SourceApplicationEntityTitle',
                Type: 'String',
                Value: 'OSIRIX',
              },
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdImageInt16: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quality: Schema.optionalKey(Schema.Number),
          returnUnsupportedImage: Schema.optionalKey(Schema.Boolean),
          id: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdImageUint16: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quality: Schema.optionalKey(Schema.Number),
          returnUnsupportedImage: Schema.optionalKey(Schema.Boolean),
          id: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdImageUint8: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quality: Schema.optionalKey(Schema.Number),
          returnUnsupportedImage: Schema.optionalKey(Schema.Boolean),
          id: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdMatlab: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdMetadata: t.procedure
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
          jsonSchemaExamples: [
            [
              'IndexInSeries',
              'ReceptionDate',
              'RemoteAET',
              'Origin',
              'TransferSyntax',
              'SopClassUid',
              'RemoteIP',
              'HttpUsername',
            ],
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdMetadataName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstancesIdMetadataName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstancesIdMetadataName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstancesIdModify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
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
          Transcode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdModule: t.procedure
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
          description: 'Information about the DICOM instance',
          jsonSchemaExamples: [
            {
              '0008,0005': { Name: 'SpecificCharacterSet', Type: 'String', Value: 'ISO_IR 192' },
              '0008,0012': { Name: 'InstanceCreationDate', Type: 'String', Value: '20151217' },
              '0008,0013': { Name: 'InstanceCreationTime', Type: 'String', Value: '125204.215000' },
              '0008,0016': {
                Name: 'SOPClassUID',
                Type: 'String',
                Value: '1.2.840.10008.5.1.4.1.1.2',
              },
              '0008,0018': {
                Name: 'SOPInstanceUID',
                Type: 'String',
                Value: '1.3.6.1.4.1.14519.5.2.1.2193.7172.168997935789297163075628247666',
              },
              '0020,0013': { Name: 'InstanceNumber', Type: 'String', Value: '155' },
              '0028,0303': {
                Name: 'LongitudinalTemporalInformationModified',
                Type: 'String',
                Value: 'MODIFIED',
              },
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdNumpy: t.procedure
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
  getInstancesIdPatient: t.procedure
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
              ID: '65ce8003-696b2eb6-03adeee7-6561ce8e-3e03f13a',
              IsStable: true,
              LastUpdate: '20200803T131236',
              MainDicomTags: {
                PatientBirthDate: '',
                PatientID: 'HN_P001',
                PatientName: 'HN_P001',
                PatientSex: 'M',
              },
              Studies: ['1c379a23-9fd28bba-02b60e5b-850ff34e-4349f09b'],
              Type: 'Patient',
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdPdf: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quality: Schema.optionalKey(Schema.Number),
          returnUnsupportedImage: Schema.optionalKey(Schema.Boolean),
          id: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstancesIdReconstruct: t.procedure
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
  getInstancesIdRendered: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          height: Schema.optionalKey(Schema.Number),
          quality: Schema.optionalKey(Schema.Number),
          returnUnsupportedImage: Schema.optionalKey(Schema.Boolean),
          smooth: Schema.optionalKey(Schema.Boolean),
          width: Schema.optionalKey(Schema.Number),
          'window-center': Schema.optionalKey(Schema.Number),
          'window-width': Schema.optionalKey(Schema.Number),
          id: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdSeries: t.procedure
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
          description: 'Information about the parent DICOM series',
          jsonSchemaExamples: [
            {
              ExpectedNumberOfInstances: null,
              ID: '52f4cb90-29d1d1a2-2ca34edd-4b8851fc-8cb269f2',
              Instances: [
                'ccc7cee2-81566098-5531d590-57b3c148-1787d177',
                'af464afa-bf0c7970-02a3c666-337a8df8-1d955e27',
                '42616941-88cbd2a7-f30ceecb-3f53b658-c641372c',
                '1470f579-11b80cb9-ecf22279-041175d9-d8f3c3ef',
                '373622cf-43a0259b-ebf55c2a-02e5ef32-1a3115f0',
                '72b68848-9729ad79-e8762db4-50d97dd3-f3591322',
                '73e2f25f-aa47b7ba-5d1c6e7b-91b98261-a195316e',
                'c22831de-6ddaa06c-1f877da5-400a8f03-83668321',
                '0c322d30-98af6f31-0bd59c19-99e07f68-317aeb3b',
                'dd69d888-f3065dac-a47c947c-1aed47c8-fc181d11',
                '...',
              ],
              IsStable: true,
              LastUpdate: '20200803T131236',
              MainDicomTags: {
                BodyPartExamined: 'CHEST',
                ImageOrientationPatient: '1\\0\\0\\0\\1\\0',
                Manufacturer: 'SIEMENS',
                Modality: 'CT',
                SeriesDate: '20091022',
                SeriesDescription: 'HEAD/NECK  2.0  B30s',
                SeriesInstanceUID:
                  '1.3.6.1.4.1.14519.5.2.1.2193.7172.215111709746721743805035350686',
                SeriesNumber: '4',
                SeriesTime: '173151.203000',
              },
              ParentStudy: '1c379a23-9fd28bba-02b60e5b-850ff34e-4349f09b',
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
  getInstancesIdSimplifiedTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ignore-length': Schema.optionalKey(Schema.Array(Schema.String)),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description: 'JSON object containing the DICOM tags and their associated value',
          jsonSchemaExamples: [
            {
              AccessionNumber: '0',
              AcquisitionDate: '20061005',
              AcquisitionNumber: '3',
              AcquisitionTime: '101812.967223',
              BitsAllocated: '16',
              BitsStored: '12',
              BodyPartExamined: 'EXTREMITY',
              Columns: '512',
              ContentDate: '20061005',
              ContentTime: '101812.967223',
              '{...}': '...',
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdStatistics: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DicomDiskSize: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Size on the disk of the DICOM instances associated with the instance, expressed in bytes',
            }),
          ),
          DicomDiskSizeMB: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Size on the disk of the DICOM instances associated with the instance, expressed in megabytes (MB)',
            }),
          ),
          DicomUncompressedSize: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Size on the disk of the uncompressed DICOM instances associated with the instance, expressed in bytes',
            }),
          ),
          DicomUncompressedSizeMB: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Size on the disk of the uncompressed DICOM instances associated with the instance, expressed in megabytes (MB)',
            }),
          ),
          DiskSize: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Size of the instance on the disk in bytes, expressed as a string for 64bit compatibility with JSON',
            }),
          ),
          DiskSizeMB: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Size of the instance on the disk, expressed in megabytes (MB)',
            }),
          ),
          UncompressedSize: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Size of the instance after decompression in bytes, expressed as a string for 64bit compatibility with JSON',
            }),
          ),
          UncompressedSizeMB: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Size of the instance after decompression, expressed in megabytes (MB). This is different from `DiskSizeMB` iff `StorageCompression` is `true`.',
            }),
          ),
        }).annotate({
          description: '',
          jsonSchemaExamples: [
            {
              DicomDiskSize: '526744',
              DicomDiskSizeMB: 0,
              DicomUncompressedSize: '526744',
              DicomUncompressedSizeMB: 0,
              DiskSize: '539420',
              DiskSizeMB: 0,
              UncompressedSize: '539420',
              UncompressedSizeMB: 0,
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdStudy: t.procedure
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
              ID: '1c379a23-9fd28bba-02b60e5b-850ff34e-4349f09b',
              IsStable: true,
              LastUpdate: '20200803T131236',
              MainDicomTags: {
                AccessionNumber: '2819497684894126',
                ReferringPhysicianName: '',
                StudyDate: '20091022',
                StudyDescription: 'RT^HEAD_NECK (Adult)',
                StudyID: '',
                StudyInstanceUID:
                  '1.3.6.1.4.1.14519.5.2.1.2193.7172.847236098565581057121195872945',
                StudyTime: '172721.327000',
              },
              ParentPatient: '65ce8003-696b2eb6-03adeee7-6561ce8e-3e03f13a',
              PatientMainDicomTags: {
                PatientBirthDate: '',
                PatientID: 'HN_P001',
                PatientName: 'HN_P001',
                PatientSex: 'M',
              },
              Series: [
                '9c7031b2-97909802-c35563e6-168bf0af-5cfbdce4',
                '1d9c4560-6480f3d9-0a4d3654-65715f38-755ad2e0',
                '52f4cb90-29d1d1a2-2ca34edd-4b8851fc-8cb269f2',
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
  getInstancesIdTags: t.procedure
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
          description: 'JSON object containing the DICOM tags and their associated value',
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
              '0008,0018': {
                Name: 'SOPInstanceUID',
                Type: 'String',
                Value: '1.3.12.2.1107.5.1.4.54693.30000006100507010800000005269',
              },
              '0008,0020': { Name: 'StudyDate', Type: 'String', Value: '20061005' },
              '0008,0021': { Name: 'SeriesDate', Type: 'String', Value: '20061005' },
              '0008,0022': { Name: 'AcquisitionDate', Type: 'String', Value: '20061005' },
              '0008,0023': { Name: 'ContentDate', Type: 'String', Value: '20061005' },
              '0008,0030': { Name: 'StudyTime', Type: 'String', Value: '101556.921000' },
              '0008,0031': { Name: 'SeriesTime', Type: 'String', Value: '102051.046000' },
              '{...}': '...',
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
