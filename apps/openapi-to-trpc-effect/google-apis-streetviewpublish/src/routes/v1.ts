import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchDeletePhotosResponseSchema,
  BatchGetPhotosResponseSchema,
  BatchUpdatePhotosResponseSchema,
  ConnectionSchema,
  EmptySchema,
  ImuSchema,
  LatLngBoundsSchema,
  ListPhotoSequencesResponseSchema,
  ListPhotosResponseSchema,
  OperationSchema,
  PhotoIdSchema,
  PhotoSchema,
  PlaceSchema,
  PoseSchema,
  ProcessingFailureDetailsSchema,
  UpdatePhotoRequestSchema,
  UploadRefSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1Photo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          captureTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. Absolute time when the photo was captured. When the photo has no exif timestamp, this is used to set a timestamp in the photo metadata.',
            }),
          ),
          connections: Schema.optionalKey(
            Schema.Array(ConnectionSchema).annotate({
              description:
                'Optional. Connections to other photos. A connection represents the link from this photo to another photo.',
            }),
          ),
          downloadUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The download URL for the photo bytes. This field is set only when GetPhotoRequest.view is set to PhotoView.INCLUDE_DOWNLOAD_URL.',
              readOnly: true,
            }),
          ),
          mapsPublishStatus: Schema.optionalKey(
            Schema.Literals([
              'UNSPECIFIED_MAPS_PUBLISH_STATUS',
              'PUBLISHED',
              'REJECTED_UNKNOWN',
            ]).annotate({
              description:
                'Output only. Status in Google Maps, whether this photo was published or rejected.',
              readOnly: true,
            }),
          ),
          photoId: Schema.optionalKey(
            PhotoIdSchema.annotate({
              description:
                'Required. Output only. Required when updating a photo. Output only when creating a photo. Identifier for the photo, which is unique among all photos in Google.',
              readOnly: true,
            }),
          ),
          places: Schema.optionalKey(
            Schema.Array(PlaceSchema).annotate({
              description: 'Optional. Places where this photo belongs.',
            }),
          ),
          pose: Schema.optionalKey(
            PoseSchema.annotate({ description: 'Optional. Pose of the photo.' }),
          ),
          shareLink: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The share link for the photo.',
              readOnly: true,
            }),
          ),
          thumbnailUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The thumbnail URL for showing a preview of the given photo.',
              readOnly: true,
            }),
          ),
          transferStatus: Schema.optionalKey(
            Schema.Literals([
              'TRANSFER_STATUS_UNKNOWN',
              'NEVER_TRANSFERRED',
              'PENDING',
              'COMPLETED',
              'REJECTED',
              'EXPIRED',
              'CANCELLED',
              'RECEIVED_VIA_TRANSFER',
            ]).annotate({
              description: 'Output only. Status of rights transfer on this photo.',
              readOnly: true,
            }),
          ),
          uploadReference: Schema.optionalKey(
            UploadRefSchema.annotate({
              description:
                'Input only. Required when creating a photo. Input only. The resource URL where the photo bytes are uploaded to.',
            }),
          ),
          uploadTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Time when the image was uploaded.',
              readOnly: true,
            }),
          ),
          viewCount: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. View count of the photo.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PhotoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PhotoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          id: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          captureTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. Absolute time when the photo was captured. When the photo has no exif timestamp, this is used to set a timestamp in the photo metadata.',
            }),
          ),
          connections: Schema.optionalKey(
            Schema.Array(ConnectionSchema).annotate({
              description:
                'Optional. Connections to other photos. A connection represents the link from this photo to another photo.',
            }),
          ),
          downloadUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The download URL for the photo bytes. This field is set only when GetPhotoRequest.view is set to PhotoView.INCLUDE_DOWNLOAD_URL.',
              readOnly: true,
            }),
          ),
          mapsPublishStatus: Schema.optionalKey(
            Schema.Literals([
              'UNSPECIFIED_MAPS_PUBLISH_STATUS',
              'PUBLISHED',
              'REJECTED_UNKNOWN',
            ]).annotate({
              description:
                'Output only. Status in Google Maps, whether this photo was published or rejected.',
              readOnly: true,
            }),
          ),
          photoId: Schema.optionalKey(
            PhotoIdSchema.annotate({
              description:
                'Required. Output only. Required when updating a photo. Output only when creating a photo. Identifier for the photo, which is unique among all photos in Google.',
              readOnly: true,
            }),
          ),
          places: Schema.optionalKey(
            Schema.Array(PlaceSchema).annotate({
              description: 'Optional. Places where this photo belongs.',
            }),
          ),
          pose: Schema.optionalKey(
            PoseSchema.annotate({ description: 'Optional. Pose of the photo.' }),
          ),
          shareLink: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The share link for the photo.',
              readOnly: true,
            }),
          ),
          thumbnailUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The thumbnail URL for showing a preview of the given photo.',
              readOnly: true,
            }),
          ),
          transferStatus: Schema.optionalKey(
            Schema.Literals([
              'TRANSFER_STATUS_UNKNOWN',
              'NEVER_TRANSFERRED',
              'PENDING',
              'COMPLETED',
              'REJECTED',
              'EXPIRED',
              'CANCELLED',
              'RECEIVED_VIA_TRANSFER',
            ]).annotate({
              description: 'Output only. Status of rights transfer on this photo.',
              readOnly: true,
            }),
          ),
          uploadReference: Schema.optionalKey(
            UploadRefSchema.annotate({
              description:
                'Input only. Required when creating a photo. Input only. The resource URL where the photo bytes are uploaded to.',
            }),
          ),
          uploadTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Time when the image was uploaded.',
              readOnly: true,
            }),
          ),
          viewCount: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. View count of the photo.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PhotoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PhotoPhotoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          photoId: Schema.String,
          languageCode: Schema.optionalKey(Schema.String),
          view: Schema.optionalKey(Schema.Literals(['BASIC', 'INCLUDE_DOWNLOAD_URL'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PhotoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PhotoPhotoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          photoId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PhotoStartUpload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UploadRefSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PhotoSequence: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          inputType: Schema.optionalKey(
            Schema.Literals(['INPUT_TYPE_UNSPECIFIED', 'VIDEO', 'XDM']),
          ),
          captureTimeOverride: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. Absolute time when the photo sequence starts to be captured. If the photo sequence is a video, this is the start time of the video. If this field is populated in input, it overrides the capture time in the video or XDM file.',
            }),
          ),
          distanceMeters: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Output only. The computed distance of the photo sequence in meters.',
              readOnly: true,
            }),
          ),
          failureDetails: Schema.optionalKey(
            ProcessingFailureDetailsSchema.annotate({
              description:
                'Output only. If this sequence has `failure_reason` set, this may contain additional details about the failure.',
              readOnly: true,
            }),
          ),
          failureReason: Schema.optionalKey(
            Schema.Literals([
              'PROCESSING_FAILURE_REASON_UNSPECIFIED',
              'LOW_RESOLUTION',
              'DUPLICATE',
              'INSUFFICIENT_GPS',
              'NO_OVERLAP_GPS',
              'INVALID_GPS',
              'FAILED_TO_REFINE_POSITIONS',
              'TAKEDOWN',
              'CORRUPT_VIDEO',
              'INTERNAL',
              'INVALID_VIDEO_FORMAT',
              'INVALID_VIDEO_DIMENSIONS',
              'INVALID_CAPTURE_TIME',
              'GPS_DATA_GAP',
              'JUMPY_GPS',
              'INVALID_IMU',
              'INSUFFICIENT_IMU',
              'INSUFFICIENT_OVERLAP_TIME_SERIES',
              'IMU_DATA_GAP',
              'UNSUPPORTED_CAMERA',
              'NOT_OUTDOORS',
              'INSUFFICIENT_VIDEO_FRAMES',
              'INSUFFICIENT_MOVEMENT',
            ]).annotate({
              description:
                'Output only. If this sequence has processing_state = FAILED, this will contain the reason why it failed. If the processing_state is any other value, this field will be unset.',
              readOnly: true,
            }),
          ),
          filename: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The filename of the upload. Does not include the directory path. Only available if the sequence was uploaded on a platform that provides the filename.',
              readOnly: true,
            }),
          ),
          gpsSource: Schema.optionalKey(
            Schema.Literals(['PHOTO_SEQUENCE', 'CAMERA_MOTION_METADATA_TRACK']).annotate({
              description:
                'Input only. If both raw_gps_timeline and the Camera Motion Metadata Track (CAMM) contain GPS measurements, indicate which takes precedence.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. Unique identifier for the photo sequence. This also acts as a long running operation ID if uploading is performed asynchronously.',
              readOnly: true,
            }),
          ),
          imu: Schema.optionalKey(
            ImuSchema.annotate({
              description:
                'Input only. Three axis IMU data for the collection. If this data is too large to put in the request, then it should be put in the CAMM track for the video. This data always takes precedence over the equivalent CAMM data, if it exists.',
            }),
          ),
          photos: Schema.optionalKey(
            Schema.Array(PhotoSchema).annotate({
              description: 'Output only. Photos with increasing timestamps.',
              readOnly: true,
            }),
          ),
          processingState: Schema.optionalKey(
            Schema.Literals([
              'PROCESSING_STATE_UNSPECIFIED',
              'PENDING',
              'PROCESSING',
              'PROCESSED',
              'FAILED',
            ]).annotate({
              description: 'Output only. The processing state of this sequence.',
              readOnly: true,
            }),
          ),
          rawGpsTimeline: Schema.optionalKey(
            Schema.Array(PoseSchema).annotate({
              description:
                "Input only. Raw GPS measurements with increasing timestamps from the device that aren't time synced with each photo. These raw measurements will be used to infer the pose of each frame. Required in input when InputType is VIDEO and raw GPS measurements are not in Camera Motion Metadata Track (CAMM). User can indicate which takes precedence using gps_source if raw GPS measurements are provided in both raw_gps_timeline and Camera Motion Metadata Track (CAMM).",
            }),
          ),
          sequenceBounds: Schema.optionalKey(
            LatLngBoundsSchema.annotate({
              description:
                'Output only. A rectangular box that encapsulates every image in this photo sequence.',
              readOnly: true,
            }),
          ),
          uploadReference: Schema.optionalKey(
            UploadRefSchema.annotate({
              description:
                'Input only. Required when creating photo sequence. The resource name where the bytes of the photo sequence (in the form of video) are uploaded.',
            }),
          ),
          uploadTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The time this photo sequence was created in uSV Store service.',
              readOnly: true,
            }),
          ),
          viewCount: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The total number of views that all the published images in this PhotoSequence have received.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PhotoSequenceSequenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          sequenceId: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          view: Schema.optionalKey(Schema.Literals(['BASIC', 'INCLUDE_DOWNLOAD_URL'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PhotoSequenceSequenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          sequenceId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PhotoSequenceStartUpload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UploadRefSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PhotoSequences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListPhotoSequencesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Photos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          languageCode: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          view: Schema.optionalKey(Schema.Literals(['BASIC', 'INCLUDE_DOWNLOAD_URL'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListPhotosResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PhotosBatchDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          photoIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Required. IDs of the Photos. HTTP GET requests require the following syntax for the URL query parameter: `photoIds=&photoIds=&...`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchDeletePhotosResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PhotosBatchGet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          languageCode: Schema.optionalKey(Schema.String),
          photoIds: Schema.optionalKey(Schema.Array(Schema.String)),
          view: Schema.optionalKey(Schema.Literals(['BASIC', 'INCLUDE_DOWNLOAD_URL'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchGetPhotosResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PhotosBatchUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          updatePhotoRequests: Schema.optionalKey(
            Schema.Array(UpdatePhotoRequestSchema).annotate({
              description: 'Required. List of UpdatePhotoRequests.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchUpdatePhotosResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
