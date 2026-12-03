import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  postV1Photo: oc
    .route({
      method: 'POST',
      path: '/v1/photo',
      tags: ['photo'],
      description:
        'After the client finishes uploading the photo with the returned UploadRef, CreatePhoto publishes the uploaded Photo to Street View on Google Maps. Currently, the only way to set heading, pitch, and roll in CreatePhoto is through the [Photo Sphere XMP metadata](https://developers.google.com/streetview/spherical-metadata) in the photo bytes. CreatePhoto ignores the `pose.heading`, `pose.pitch`, `pose.roll`, `pose.altitude`, and `pose.level` fields in Pose. This method returns the following error codes: * google.rpc.Code.INVALID_ARGUMENT if the request is malformed or if the uploaded photo is not a 360 photo. * google.rpc.Code.NOT_FOUND if the upload reference does not exist. * google.rpc.Code.RESOURCE_EXHAUSTED if the account has reached the storage limit.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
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
        photoId: PhotoIdSchema.exactOptional(),
        places: z
          .array(PlaceSchema)
          .meta({ description: 'Optional. Places where this photo belongs.' })
          .exactOptional(),
        pose: PoseSchema.exactOptional(),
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
        uploadReference: UploadRefSchema.exactOptional(),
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
    .output(PhotoSchema),
  putV1PhotoId: oc
    .route({
      method: 'PUT',
      path: '/v1/photo/{id}',
      tags: ['photo'],
      description:
        'Updates the metadata of a Photo, such as pose, place association, connections, etc. Changing the pixels of a photo is not supported. Only the fields specified in the updateMask field are used. If `updateMask` is not present, the update applies to all fields. This method returns the following error codes: * google.rpc.Code.PERMISSION_DENIED if the requesting user did not create the requested photo. * google.rpc.Code.INVALID_ARGUMENT if the request is malformed. * google.rpc.Code.NOT_FOUND if the requested photo does not exist. * google.rpc.Code.UNAVAILABLE if the requested Photo is still being indexed.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
        photoId: PhotoIdSchema.exactOptional(),
        places: z
          .array(PlaceSchema)
          .meta({ description: 'Optional. Places where this photo belongs.' })
          .exactOptional(),
        pose: PoseSchema.exactOptional(),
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
        uploadReference: UploadRefSchema.exactOptional(),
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
    .output(PhotoSchema),
  getV1PhotoPhotoId: oc
    .route({
      method: 'GET',
      path: '/v1/photo/{photoId}',
      tags: ['photo'],
      description:
        'Gets the metadata of the specified Photo. This method returns the following error codes: * google.rpc.Code.PERMISSION_DENIED if the requesting user did not create the requested Photo. * google.rpc.Code.NOT_FOUND if the requested Photo does not exist. * google.rpc.Code.UNAVAILABLE if the requested Photo is still being indexed.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        photoId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        languageCode: z.string().exactOptional(),
        view: z.enum(['BASIC', 'INCLUDE_DOWNLOAD_URL']).exactOptional(),
      }),
    )
    .output(PhotoSchema),
  deleteV1PhotoPhotoId: oc
    .route({
      method: 'DELETE',
      path: '/v1/photo/{photoId}',
      tags: ['photo'],
      description:
        'Deletes a Photo and its metadata. This method returns the following error codes: * google.rpc.Code.PERMISSION_DENIED if the requesting user did not create the requested photo. * google.rpc.Code.NOT_FOUND if the photo ID does not exist.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        photoId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema),
  postV1PhotoStartUpload: oc
    .route({
      method: 'POST',
      path: '/v1/photo:startUpload',
      tags: ['photo'],
      description:
        'Creates an upload session to start uploading photo bytes. The method uses the upload URL of the returned UploadRef to upload the bytes for the Photo. In addition to the photo requirements shown in https://support.google.com/maps/answer/7012050?ref_topic=6275604, the photo must meet the following requirements: * Photo Sphere XMP metadata must be included in the photo metadata. See https://developers.google.com/streetview/spherical-metadata for the required fields. * The pixel size of the photo must meet the size requirements listed in https://support.google.com/maps/answer/7012050?ref_topic=6275604, and the photo must be a full 360 horizontally. After the upload completes, the method uses UploadRef with CreatePhoto to create the Photo object entry.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(UploadRefSchema),
  postV1PhotoSequence: oc
    .route({
      method: 'POST',
      path: '/v1/photoSequence',
      tags: ['photoSequence'],
      description:
        'After the client finishes uploading the PhotoSequence with the returned UploadRef, CreatePhotoSequence extracts a sequence of 360 photos from a video or Extensible Device Metadata (XDM, http://www.xdm.org/) to be published to Street View on Google Maps. `CreatePhotoSequence` returns an Operation, with the PhotoSequence Id set in the `Operation.name` field. This method returns the following error codes: * google.rpc.Code.INVALID_ARGUMENT if the request is malformed. * google.rpc.Code.NOT_FOUND if the upload reference does not exist.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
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
        failureDetails: ProcessingFailureDetailsSchema.exactOptional(),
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
        imu: ImuSchema.exactOptional(),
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
        sequenceBounds: LatLngBoundsSchema.exactOptional(),
        uploadReference: UploadRefSchema.exactOptional(),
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
    .output(OperationSchema),
  getV1PhotoSequenceSequenceId: oc
    .route({
      method: 'GET',
      path: '/v1/photoSequence/{sequenceId}',
      tags: ['photoSequence'],
      description:
        'Gets the metadata of the specified PhotoSequence via the Operation interface. This method returns the following three types of responses: * `Operation.done` = false, if the processing of PhotoSequence is not finished yet. * `Operation.done` = true and `Operation.error` is populated, if there was an error in processing. * `Operation.done` = true and `Operation.response` is poulated, which contains a PhotoSequence message. This method returns the following error codes: * google.rpc.Code.PERMISSION_DENIED if the requesting user did not create the requested PhotoSequence. * google.rpc.Code.NOT_FOUND if the requested PhotoSequence does not exist.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        sequenceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        view: z.enum(['BASIC', 'INCLUDE_DOWNLOAD_URL']).exactOptional(),
      }),
    )
    .output(OperationSchema),
  deleteV1PhotoSequenceSequenceId: oc
    .route({
      method: 'DELETE',
      path: '/v1/photoSequence/{sequenceId}',
      tags: ['photoSequence'],
      description:
        'Deletes a PhotoSequence and its metadata. This method returns the following error codes: * google.rpc.Code.PERMISSION_DENIED if the requesting user did not create the requested photo sequence. * google.rpc.Code.NOT_FOUND if the photo sequence ID does not exist. * google.rpc.Code.FAILED_PRECONDITION if the photo sequence ID is not yet finished processing.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        sequenceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema),
  postV1PhotoSequenceStartUpload: oc
    .route({
      method: 'POST',
      path: '/v1/photoSequence:startUpload',
      tags: ['photoSequence'],
      description:
        'Creates an upload session to start uploading photo sequence data. The upload URL of the returned UploadRef is used to upload the data for the `photoSequence`. After the upload is complete, the UploadRef is used with CreatePhotoSequence to create the PhotoSequence object entry.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(UploadRefSchema),
  getV1PhotoSequences: oc
    .route({
      method: 'GET',
      path: '/v1/photoSequences',
      tags: ['photoSequences'],
      description:
        'Lists all the PhotoSequences that belong to the user, in descending CreatePhotoSequence timestamp order.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListPhotoSequencesResponseSchema),
  getV1Photos: oc
    .route({
      method: 'GET',
      path: '/v1/photos',
      tags: ['photos'],
      description:
        'Lists all the Photos that belong to the user. > Note: Recently created photos that are still being indexed are not returned in the response.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        languageCode: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        view: z.enum(['BASIC', 'INCLUDE_DOWNLOAD_URL']).exactOptional(),
      }),
    )
    .output(ListPhotosResponseSchema),
  postV1PhotosBatchDelete: oc
    .route({
      method: 'POST',
      path: '/v1/photos:batchDelete',
      tags: ['photos'],
      description:
        'Deletes a list of Photos and their metadata. Note that if BatchDeletePhotos fails, either critical fields are missing or there is an authentication error. Even if BatchDeletePhotos succeeds, individual photos in the batch may have failures. These failures are specified in each PhotoResponse.status in BatchDeletePhotosResponse.results. See DeletePhoto for specific failures that can occur per photo.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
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
    .output(BatchDeletePhotosResponseSchema),
  getV1PhotosBatchGet: oc
    .route({
      method: 'GET',
      path: '/v1/photos:batchGet',
      tags: ['photos'],
      description:
        'Gets the metadata of the specified Photo batch. Note that if BatchGetPhotos fails, either critical fields are missing or there is an authentication error. Even if BatchGetPhotos succeeds, individual photos in the batch may have failures. These failures are specified in each PhotoResponse.status in BatchGetPhotosResponse.results. See GetPhoto for specific failures that can occur per photo.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        languageCode: z.string().exactOptional(),
        photoIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        view: z.enum(['BASIC', 'INCLUDE_DOWNLOAD_URL']).exactOptional(),
      }),
    )
    .output(BatchGetPhotosResponseSchema),
  postV1PhotosBatchUpdate: oc
    .route({
      method: 'POST',
      path: '/v1/photos:batchUpdate',
      tags: ['photos'],
      description:
        'Updates the metadata of Photos, such as pose, place association, connections, etc. Changing the pixels of photos is not supported. Note that if BatchUpdatePhotos fails, either critical fields are missing or there is an authentication error. Even if BatchUpdatePhotos succeeds, individual photos in the batch may have failures. These failures are specified in each PhotoResponse.status in BatchUpdatePhotosResponse.results. See UpdatePhoto for specific failures that can occur per photo. Only the fields specified in updateMask field are used. If `updateMask` is not present, the update applies to all fields. The number of UpdatePhotoRequest messages in a BatchUpdatePhotosRequest must not exceed 20. > Note: To update Pose.altitude, Pose.latLngPair has to be filled as well. Otherwise, the request will fail.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        updatePhotoRequests: z
          .array(UpdatePhotoRequestSchema)
          .meta({ description: 'Required. List of UpdatePhotoRequests.' })
          .exactOptional(),
      }),
    )
    .output(BatchUpdatePhotosResponseSchema),
}
