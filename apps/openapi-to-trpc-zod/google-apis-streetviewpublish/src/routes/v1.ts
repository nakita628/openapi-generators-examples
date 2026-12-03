import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        captureTime: z
          .string()
          .meta({
            description:
              'Optional. Absolute time when the photo was captured. When the photo has no exif timestamp, this is used to set a timestamp in the photo metadata.',
          })
          .exactOptional(),
        connections: z
          .array(ConnectionSchema)
          .meta({
            description:
              'Optional. Connections to other photos. A connection represents the link from this photo to another photo.',
          })
          .exactOptional(),
        downloadUrl: z
          .string()
          .meta({
            description:
              'Output only. The download URL for the photo bytes. This field is set only when GetPhotoRequest.view is set to PhotoView.INCLUDE_DOWNLOAD_URL.',
            readOnly: true,
          })
          .exactOptional(),
        mapsPublishStatus: z
          .enum(['UNSPECIFIED_MAPS_PUBLISH_STATUS', 'PUBLISHED', 'REJECTED_UNKNOWN'])
          .meta({
            description:
              'Output only. Status in Google Maps, whether this photo was published or rejected.',
            readOnly: true,
          })
          .exactOptional(),
        photoId: PhotoIdSchema.meta({
          description:
            'Required. Output only. Required when updating a photo. Output only when creating a photo. Identifier for the photo, which is unique among all photos in Google.',
          readOnly: true,
        }).exactOptional(),
        places: z
          .array(PlaceSchema)
          .meta({ description: 'Optional. Places where this photo belongs.' })
          .exactOptional(),
        pose: PoseSchema.meta({ description: 'Optional. Pose of the photo.' }).exactOptional(),
        shareLink: z
          .string()
          .meta({ description: 'Output only. The share link for the photo.', readOnly: true })
          .exactOptional(),
        thumbnailUrl: z
          .string()
          .meta({
            description: 'Output only. The thumbnail URL for showing a preview of the given photo.',
            readOnly: true,
          })
          .exactOptional(),
        transferStatus: z
          .enum([
            'TRANSFER_STATUS_UNKNOWN',
            'NEVER_TRANSFERRED',
            'PENDING',
            'COMPLETED',
            'REJECTED',
            'EXPIRED',
            'CANCELLED',
            'RECEIVED_VIA_TRANSFER',
          ])
          .meta({
            description: 'Output only. Status of rights transfer on this photo.',
            readOnly: true,
          })
          .exactOptional(),
        uploadReference: UploadRefSchema.meta({
          description:
            'Input only. Required when creating a photo. Input only. The resource URL where the photo bytes are uploaded to.',
        }).exactOptional(),
        uploadTime: z
          .string()
          .meta({ description: 'Output only. Time when the image was uploaded.', readOnly: true })
          .exactOptional(),
        viewCount: z
          .string()
          .meta({ description: 'Output only. View count of the photo.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(PhotoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PhotoId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
        updateMask: z.string().exactOptional(),
        captureTime: z
          .string()
          .meta({
            description:
              'Optional. Absolute time when the photo was captured. When the photo has no exif timestamp, this is used to set a timestamp in the photo metadata.',
          })
          .exactOptional(),
        connections: z
          .array(ConnectionSchema)
          .meta({
            description:
              'Optional. Connections to other photos. A connection represents the link from this photo to another photo.',
          })
          .exactOptional(),
        downloadUrl: z
          .string()
          .meta({
            description:
              'Output only. The download URL for the photo bytes. This field is set only when GetPhotoRequest.view is set to PhotoView.INCLUDE_DOWNLOAD_URL.',
            readOnly: true,
          })
          .exactOptional(),
        mapsPublishStatus: z
          .enum(['UNSPECIFIED_MAPS_PUBLISH_STATUS', 'PUBLISHED', 'REJECTED_UNKNOWN'])
          .meta({
            description:
              'Output only. Status in Google Maps, whether this photo was published or rejected.',
            readOnly: true,
          })
          .exactOptional(),
        photoId: PhotoIdSchema.meta({
          description:
            'Required. Output only. Required when updating a photo. Output only when creating a photo. Identifier for the photo, which is unique among all photos in Google.',
          readOnly: true,
        }).exactOptional(),
        places: z
          .array(PlaceSchema)
          .meta({ description: 'Optional. Places where this photo belongs.' })
          .exactOptional(),
        pose: PoseSchema.meta({ description: 'Optional. Pose of the photo.' }).exactOptional(),
        shareLink: z
          .string()
          .meta({ description: 'Output only. The share link for the photo.', readOnly: true })
          .exactOptional(),
        thumbnailUrl: z
          .string()
          .meta({
            description: 'Output only. The thumbnail URL for showing a preview of the given photo.',
            readOnly: true,
          })
          .exactOptional(),
        transferStatus: z
          .enum([
            'TRANSFER_STATUS_UNKNOWN',
            'NEVER_TRANSFERRED',
            'PENDING',
            'COMPLETED',
            'REJECTED',
            'EXPIRED',
            'CANCELLED',
            'RECEIVED_VIA_TRANSFER',
          ])
          .meta({
            description: 'Output only. Status of rights transfer on this photo.',
            readOnly: true,
          })
          .exactOptional(),
        uploadReference: UploadRefSchema.meta({
          description:
            'Input only. Required when creating a photo. Input only. The resource URL where the photo bytes are uploaded to.',
        }).exactOptional(),
        uploadTime: z
          .string()
          .meta({ description: 'Output only. Time when the image was uploaded.', readOnly: true })
          .exactOptional(),
        viewCount: z
          .string()
          .meta({ description: 'Output only. View count of the photo.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(PhotoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PhotoPhotoId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        photoId: z.string(),
        languageCode: z.string().exactOptional(),
        view: z.enum(['BASIC', 'INCLUDE_DOWNLOAD_URL']).exactOptional(),
      }),
    )
    .output(PhotoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PhotoPhotoId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        photoId: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PhotoStartUpload: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(UploadRefSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PhotoSequence: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        inputType: z.enum(['INPUT_TYPE_UNSPECIFIED', 'VIDEO', 'XDM']).exactOptional(),
        captureTimeOverride: z
          .string()
          .meta({
            description:
              'Optional. Absolute time when the photo sequence starts to be captured. If the photo sequence is a video, this is the start time of the video. If this field is populated in input, it overrides the capture time in the video or XDM file.',
          })
          .exactOptional(),
        distanceMeters: z
          .number()
          .meta({
            description: 'Output only. The computed distance of the photo sequence in meters.',
            readOnly: true,
          })
          .exactOptional(),
        failureDetails: ProcessingFailureDetailsSchema.meta({
          description:
            'Output only. If this sequence has `failure_reason` set, this may contain additional details about the failure.',
          readOnly: true,
        }).exactOptional(),
        failureReason: z
          .enum([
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
          ])
          .meta({
            description:
              'Output only. If this sequence has processing_state = FAILED, this will contain the reason why it failed. If the processing_state is any other value, this field will be unset.',
            readOnly: true,
          })
          .exactOptional(),
        filename: z
          .string()
          .meta({
            description:
              'Output only. The filename of the upload. Does not include the directory path. Only available if the sequence was uploaded on a platform that provides the filename.',
            readOnly: true,
          })
          .exactOptional(),
        gpsSource: z
          .enum(['PHOTO_SEQUENCE', 'CAMERA_MOTION_METADATA_TRACK'])
          .meta({
            description:
              'Input only. If both raw_gps_timeline and the Camera Motion Metadata Track (CAMM) contain GPS measurements, indicate which takes precedence.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Output only. Unique identifier for the photo sequence. This also acts as a long running operation ID if uploading is performed asynchronously.',
            readOnly: true,
          })
          .exactOptional(),
        imu: ImuSchema.meta({
          description:
            'Input only. Three axis IMU data for the collection. If this data is too large to put in the request, then it should be put in the CAMM track for the video. This data always takes precedence over the equivalent CAMM data, if it exists.',
        }).exactOptional(),
        photos: z
          .array(PhotoSchema)
          .meta({ description: 'Output only. Photos with increasing timestamps.', readOnly: true })
          .exactOptional(),
        processingState: z
          .enum(['PROCESSING_STATE_UNSPECIFIED', 'PENDING', 'PROCESSING', 'PROCESSED', 'FAILED'])
          .meta({
            description: 'Output only. The processing state of this sequence.',
            readOnly: true,
          })
          .exactOptional(),
        rawGpsTimeline: z
          .array(PoseSchema)
          .meta({
            description:
              "Input only. Raw GPS measurements with increasing timestamps from the device that aren't time synced with each photo. These raw measurements will be used to infer the pose of each frame. Required in input when InputType is VIDEO and raw GPS measurements are not in Camera Motion Metadata Track (CAMM). User can indicate which takes precedence using gps_source if raw GPS measurements are provided in both raw_gps_timeline and Camera Motion Metadata Track (CAMM).",
          })
          .exactOptional(),
        sequenceBounds: LatLngBoundsSchema.meta({
          description:
            'Output only. A rectangular box that encapsulates every image in this photo sequence.',
          readOnly: true,
        }).exactOptional(),
        uploadReference: UploadRefSchema.meta({
          description:
            'Input only. Required when creating photo sequence. The resource name where the bytes of the photo sequence (in the form of video) are uploaded.',
        }).exactOptional(),
        uploadTime: z
          .string()
          .meta({
            description:
              'Output only. The time this photo sequence was created in uSV Store service.',
            readOnly: true,
          })
          .exactOptional(),
        viewCount: z
          .string()
          .meta({
            description:
              'Output only. The total number of views that all the published images in this PhotoSequence have received.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PhotoSequenceSequenceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        sequenceId: z.string(),
        filter: z.string().exactOptional(),
        view: z.enum(['BASIC', 'INCLUDE_DOWNLOAD_URL']).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PhotoSequenceSequenceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        sequenceId: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PhotoSequenceStartUpload: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(UploadRefSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PhotoSequences: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListPhotoSequencesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Photos: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        languageCode: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        view: z.enum(['BASIC', 'INCLUDE_DOWNLOAD_URL']).exactOptional(),
      }),
    )
    .output(ListPhotosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PhotosBatchDelete: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        photoIds: z
          .array(z.string())
          .meta({
            description:
              'Required. IDs of the Photos. HTTP GET requests require the following syntax for the URL query parameter: `photoIds=&photoIds=&...`.',
          })
          .exactOptional(),
      }),
    )
    .output(BatchDeletePhotosResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PhotosBatchGet: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        languageCode: z.string().exactOptional(),
        photoIds: z.array(z.string()).exactOptional(),
        view: z.enum(['BASIC', 'INCLUDE_DOWNLOAD_URL']).exactOptional(),
      }),
    )
    .output(BatchGetPhotosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PhotosBatchUpdate: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        updatePhotoRequests: z
          .array(UpdatePhotoRequestSchema)
          .meta({ description: 'Required. List of UpdatePhotoRequests.' })
          .exactOptional(),
      }),
    )
    .output(BatchUpdatePhotosResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
