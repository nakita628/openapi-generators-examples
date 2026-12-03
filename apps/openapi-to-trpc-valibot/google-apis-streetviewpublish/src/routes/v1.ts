import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          captureTime: v.pipe(
            v.string(),
            v.description(
              'Optional. Absolute time when the photo was captured. When the photo has no exif timestamp, this is used to set a timestamp in the photo metadata.',
            ),
          ),
          connections: v.pipe(
            v.array(ConnectionSchema),
            v.description(
              'Optional. Connections to other photos. A connection represents the link from this photo to another photo.',
            ),
          ),
          downloadUrl: v.pipe(
            v.string(),
            v.description(
              'Output only. The download URL for the photo bytes. This field is set only when GetPhotoRequest.view is set to PhotoView.INCLUDE_DOWNLOAD_URL.',
            ),
            v.metadata({ readOnly: true }),
          ),
          mapsPublishStatus: v.pipe(
            v.picklist(['UNSPECIFIED_MAPS_PUBLISH_STATUS', 'PUBLISHED', 'REJECTED_UNKNOWN']),
            v.description(
              'Output only. Status in Google Maps, whether this photo was published or rejected.',
            ),
            v.metadata({ readOnly: true }),
          ),
          photoId: v.pipe(
            PhotoIdSchema,
            v.description(
              'Required. Output only. Required when updating a photo. Output only when creating a photo. Identifier for the photo, which is unique among all photos in Google.',
            ),
            v.metadata({ readOnly: true }),
          ),
          places: v.pipe(
            v.array(PlaceSchema),
            v.description('Optional. Places where this photo belongs.'),
          ),
          pose: v.pipe(PoseSchema, v.description('Optional. Pose of the photo.')),
          shareLink: v.pipe(
            v.string(),
            v.description('Output only. The share link for the photo.'),
            v.metadata({ readOnly: true }),
          ),
          thumbnailUrl: v.pipe(
            v.string(),
            v.description(
              'Output only. The thumbnail URL for showing a preview of the given photo.',
            ),
            v.metadata({ readOnly: true }),
          ),
          transferStatus: v.pipe(
            v.picklist([
              'TRANSFER_STATUS_UNKNOWN',
              'NEVER_TRANSFERRED',
              'PENDING',
              'COMPLETED',
              'REJECTED',
              'EXPIRED',
              'CANCELLED',
              'RECEIVED_VIA_TRANSFER',
            ]),
            v.description('Output only. Status of rights transfer on this photo.'),
            v.metadata({ readOnly: true }),
          ),
          uploadReference: v.pipe(
            UploadRefSchema,
            v.description(
              'Input only. Required when creating a photo. Input only. The resource URL where the photo bytes are uploaded to.',
            ),
          ),
          uploadTime: v.pipe(
            v.string(),
            v.description('Output only. Time when the image was uploaded.'),
            v.metadata({ readOnly: true }),
          ),
          viewCount: v.pipe(
            v.string(),
            v.description('Output only. View count of the photo.'),
            v.metadata({ readOnly: true }),
          ),
        }),
      ),
    )
    .output(PhotoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PhotoId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        id: v.string(),
        updateMask: v.optional(v.string()),
        captureTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Absolute time when the photo was captured. When the photo has no exif timestamp, this is used to set a timestamp in the photo metadata.',
            ),
          ),
        ),
        connections: v.optional(
          v.pipe(
            v.array(ConnectionSchema),
            v.description(
              'Optional. Connections to other photos. A connection represents the link from this photo to another photo.',
            ),
          ),
        ),
        downloadUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The download URL for the photo bytes. This field is set only when GetPhotoRequest.view is set to PhotoView.INCLUDE_DOWNLOAD_URL.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        mapsPublishStatus: v.optional(
          v.pipe(
            v.picklist(['UNSPECIFIED_MAPS_PUBLISH_STATUS', 'PUBLISHED', 'REJECTED_UNKNOWN']),
            v.description(
              'Output only. Status in Google Maps, whether this photo was published or rejected.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        photoId: v.optional(
          v.pipe(
            PhotoIdSchema,
            v.description(
              'Required. Output only. Required when updating a photo. Output only when creating a photo. Identifier for the photo, which is unique among all photos in Google.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        places: v.optional(
          v.pipe(v.array(PlaceSchema), v.description('Optional. Places where this photo belongs.')),
        ),
        pose: v.optional(v.pipe(PoseSchema, v.description('Optional. Pose of the photo.'))),
        shareLink: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The share link for the photo.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        thumbnailUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The thumbnail URL for showing a preview of the given photo.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        transferStatus: v.optional(
          v.pipe(
            v.picklist([
              'TRANSFER_STATUS_UNKNOWN',
              'NEVER_TRANSFERRED',
              'PENDING',
              'COMPLETED',
              'REJECTED',
              'EXPIRED',
              'CANCELLED',
              'RECEIVED_VIA_TRANSFER',
            ]),
            v.description('Output only. Status of rights transfer on this photo.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        uploadReference: v.optional(
          v.pipe(
            UploadRefSchema,
            v.description(
              'Input only. Required when creating a photo. Input only. The resource URL where the photo bytes are uploaded to.',
            ),
          ),
        ),
        uploadTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time when the image was uploaded.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        viewCount: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. View count of the photo.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(PhotoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PhotoPhotoId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        photoId: v.string(),
        languageCode: v.optional(v.string()),
        view: v.optional(v.picklist(['BASIC', 'INCLUDE_DOWNLOAD_URL'])),
      }),
    )
    .output(PhotoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PhotoPhotoId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        photoId: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PhotoStartUpload: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    )
    .output(UploadRefSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PhotoSequence: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          inputType: v.picklist(['INPUT_TYPE_UNSPECIFIED', 'VIDEO', 'XDM']),
          captureTimeOverride: v.pipe(
            v.string(),
            v.description(
              'Optional. Absolute time when the photo sequence starts to be captured. If the photo sequence is a video, this is the start time of the video. If this field is populated in input, it overrides the capture time in the video or XDM file.',
            ),
          ),
          distanceMeters: v.pipe(
            v.number(),
            v.description('Output only. The computed distance of the photo sequence in meters.'),
            v.metadata({ readOnly: true }),
          ),
          failureDetails: v.pipe(
            ProcessingFailureDetailsSchema,
            v.description(
              'Output only. If this sequence has `failure_reason` set, this may contain additional details about the failure.',
            ),
            v.metadata({ readOnly: true }),
          ),
          failureReason: v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'Output only. If this sequence has processing_state = FAILED, this will contain the reason why it failed. If the processing_state is any other value, this field will be unset.',
            ),
            v.metadata({ readOnly: true }),
          ),
          filename: v.pipe(
            v.string(),
            v.description(
              'Output only. The filename of the upload. Does not include the directory path. Only available if the sequence was uploaded on a platform that provides the filename.',
            ),
            v.metadata({ readOnly: true }),
          ),
          gpsSource: v.pipe(
            v.picklist(['PHOTO_SEQUENCE', 'CAMERA_MOTION_METADATA_TRACK']),
            v.description(
              'Input only. If both raw_gps_timeline and the Camera Motion Metadata Track (CAMM) contain GPS measurements, indicate which takes precedence.',
            ),
          ),
          id: v.pipe(
            v.string(),
            v.description(
              'Output only. Unique identifier for the photo sequence. This also acts as a long running operation ID if uploading is performed asynchronously.',
            ),
            v.metadata({ readOnly: true }),
          ),
          imu: v.pipe(
            ImuSchema,
            v.description(
              'Input only. Three axis IMU data for the collection. If this data is too large to put in the request, then it should be put in the CAMM track for the video. This data always takes precedence over the equivalent CAMM data, if it exists.',
            ),
          ),
          photos: v.pipe(
            v.array(PhotoSchema),
            v.description('Output only. Photos with increasing timestamps.'),
            v.metadata({ readOnly: true }),
          ),
          processingState: v.pipe(
            v.picklist([
              'PROCESSING_STATE_UNSPECIFIED',
              'PENDING',
              'PROCESSING',
              'PROCESSED',
              'FAILED',
            ]),
            v.description('Output only. The processing state of this sequence.'),
            v.metadata({ readOnly: true }),
          ),
          rawGpsTimeline: v.pipe(
            v.array(PoseSchema),
            v.description(
              "Input only. Raw GPS measurements with increasing timestamps from the device that aren't time synced with each photo. These raw measurements will be used to infer the pose of each frame. Required in input when InputType is VIDEO and raw GPS measurements are not in Camera Motion Metadata Track (CAMM). User can indicate which takes precedence using gps_source if raw GPS measurements are provided in both raw_gps_timeline and Camera Motion Metadata Track (CAMM).",
            ),
          ),
          sequenceBounds: v.pipe(
            LatLngBoundsSchema,
            v.description(
              'Output only. A rectangular box that encapsulates every image in this photo sequence.',
            ),
            v.metadata({ readOnly: true }),
          ),
          uploadReference: v.pipe(
            UploadRefSchema,
            v.description(
              'Input only. Required when creating photo sequence. The resource name where the bytes of the photo sequence (in the form of video) are uploaded.',
            ),
          ),
          uploadTime: v.pipe(
            v.string(),
            v.description(
              'Output only. The time this photo sequence was created in uSV Store service.',
            ),
            v.metadata({ readOnly: true }),
          ),
          viewCount: v.pipe(
            v.string(),
            v.description(
              'Output only. The total number of views that all the published images in this PhotoSequence have received.',
            ),
            v.metadata({ readOnly: true }),
          ),
        }),
      ),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PhotoSequenceSequenceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        sequenceId: v.string(),
        filter: v.optional(v.string()),
        view: v.optional(v.picklist(['BASIC', 'INCLUDE_DOWNLOAD_URL'])),
      }),
    )
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PhotoSequenceSequenceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        sequenceId: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PhotoSequenceStartUpload: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    )
    .output(UploadRefSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PhotoSequences: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          filter: v.string(),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
        }),
      ),
    )
    .output(ListPhotoSequencesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Photos: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          filter: v.string(),
          languageCode: v.string(),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
          view: v.picklist(['BASIC', 'INCLUDE_DOWNLOAD_URL']),
        }),
      ),
    )
    .output(ListPhotosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PhotosBatchDelete: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          photoIds: v.pipe(
            v.array(v.string()),
            v.description(
              'Required. IDs of the Photos. HTTP GET requests require the following syntax for the URL query parameter: `photoIds=&photoIds=&...`.',
            ),
          ),
        }),
      ),
    )
    .output(BatchDeletePhotosResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PhotosBatchGet: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          languageCode: v.string(),
          photoIds: v.array(v.string()),
          view: v.picklist(['BASIC', 'INCLUDE_DOWNLOAD_URL']),
        }),
      ),
    )
    .output(BatchGetPhotosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PhotosBatchUpdate: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          updatePhotoRequests: v.pipe(
            v.array(UpdatePhotoRequestSchema),
            v.description('Required. List of UpdatePhotoRequests.'),
          ),
        }),
      ),
    )
    .output(BatchUpdatePhotosResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
