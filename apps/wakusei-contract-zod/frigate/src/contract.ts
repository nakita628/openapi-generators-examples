import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AppConfigSetBodySchema,
  AppPostLoginBodySchema,
  AppPostUsersBodySchema,
  AudioTranscriptionBodySchema,
  BatchExportBodySchema,
  BatchExportResponseSchema,
  ChaptersEnumSchema,
  ChatCompletionRequestSchema,
  DebugReplayStartBodySchema,
  DebugReplayStartFromExportBodySchema,
  DebugReplayStartResponseSchema,
  DebugReplayStatusResponseSchema,
  DebugReplayStopResponseSchema,
  DetectionHardwareSchema,
  EventCreateResponseSchema,
  EventMultiDeleteResponseSchema,
  EventResponseSchema,
  EventUploadPlusResponseSchema,
  EventsDeleteBodySchema,
  EventsDescriptionBodySchema,
  ExportBulkDeleteBodySchema,
  ExportBulkReassignBodySchema,
  ExportCaseCreateBodySchema,
  ExportCaseModelSchema,
  ExportJobModelSchema,
  ExportModelSchema,
  ExportStreamEnumSchema,
  ExtensionSchema,
  FaceRecognitionResponseSchema,
  FacesResponseSchema,
  GenAIProbeBodySchema,
  GenerateObjectExamplesBodySchema,
  GenerateStateExamplesBodySchema,
  GenericResponseSchema,
  HwaccelRecommendationSchema,
  MediaSyncBodySchema,
  MotionSearchStartResponseSchema,
  MotionSearchStatusResponseSchema,
  PlaybackSourceEnumSchema,
  PreviewModelSchema,
  RegenerateDescriptionEnumSchema,
  ReviewActivityMotionResponseSchema,
  ReviewModifyMultipleBodySchema,
  ReviewSegmentResponseSchema,
  ReviewSummaryResponseSchema,
  SeverityEnumSchema,
  StartExportResponseSchema,
  ToolExecuteRequestSchema,
  TriggerTypeSchema,
  VLMMonitorRequestSchema,
  VodStreamPreferenceSchema,
} from './components'

export const contract = {
  getAnalyticsPreview: oc
    .route({
      method: 'GET',
      path: '/analytics/preview',
      tags: ['Analytics'],
      summary: 'Get Analytics Preview',
      description:
        '**Access:** Admin role required.\n\nGet the analytics report Frigate would send next, without sending it.',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  getAuthFirstTimeLogin: oc
    .route({
      method: 'GET',
      path: '/auth/first_time_login',
      tags: ['Auth'],
      summary: 'First Time Login',
      description:
        '**Access:** Public — no authentication required.\n\nReturn whether the admin first-time login help flag is set in config.\n\nThis endpoint is intentionally unauthenticated so the login page can\nquery it before a user is authenticated.',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  getAuth: oc
    .route({
      method: 'GET',
      path: '/auth',
      tags: ['Auth'],
      summary: 'Authenticate request',
      description:
        '**Access:** Public — no authentication required.\n\nAuthenticates the current request based on proxy headers or JWT token. This endpoint verifies authentication credentials and manages JWT token refresh. On success, no JSON body is returned; authentication state is communicated via response headers and cookies.',
      successStatus: 202,
      successDescription: 'Authentication Accepted (no response body)',
    })
    .output(z.any()),
  getProfile: oc
    .route({
      method: 'GET',
      path: '/profile',
      tags: ['Auth'],
      summary: 'Get user profile',
      description:
        "**Access:** Any authenticated user.\n\nReturns the current authenticated user's profile including username, role, and allowed cameras. This endpoint requires authentication and returns information about the user's permissions.",
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  getLogout: oc
    .route({
      method: 'GET',
      path: '/logout',
      tags: ['Auth'],
      summary: 'Logout user',
      description:
        '**Access:** Public — no authentication required.\n\nLogs out the current user by clearing the session cookie. After logout, subsequent requests will require re-authentication.',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  postLogin: oc
    .route({
      method: 'POST',
      path: '/login',
      tags: ['Auth'],
      summary: 'Login with credentials',
      description:
        '**Access:** Public — no authentication required.\n\nAuthenticates a user with username and password. Returns a JWT token as a secure HTTP-only cookie that can be used for subsequent API requests. The JWT token can also be retrieved from the response and used as a Bearer token in the Authorization header.\n\nExample using Bearer token:\n```\ncurl -H "Authorization: Bearer <token_value>" https://frigate_ip:8971/api/profile\n```',
      successDescription: 'Successful Response',
    })
    .input(AppPostLoginBodySchema)
    .output(z.any()),
  getUsers: oc
    .route({
      method: 'GET',
      path: '/users',
      tags: ['Auth'],
      summary: 'Get all users',
      description:
        '**Access:** Admin role required.\n\nReturns a list of all users with their usernames and roles. Requires admin role. Each user object contains the username and assigned role.',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  postUsers: oc
    .route({
      method: 'POST',
      path: '/users',
      tags: ['Auth'],
      summary: 'Create new user',
      description:
        '**Access:** Admin role required.\n\nCreates a new user with the specified username, password, and role. Requires admin role. Password must be at least 12 characters long.',
      successDescription: 'Successful Response',
    })
    .input(AppPostUsersBodySchema)
    .output(z.any()),
  deleteUsersUsername: oc
    .route({
      method: 'DELETE',
      path: '/users/{username}',
      tags: ['Auth'],
      summary: 'Delete user',
      description:
        '**Access:** Admin role required.\n\nDeletes a user by username. The built-in admin user cannot be deleted. Requires admin role. Returns success message or error if user not found.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ username: z.string() }))
    .output(z.any()),
  putUsersUsernamePassword: oc
    .route({
      method: 'PUT',
      path: '/users/{username}/password',
      tags: ['Auth'],
      summary: 'Update user password',
      description:
        "**Access:** Any authenticated user.\n\nUpdates a user's password. Users can only change their own password unless they have admin role. Requires the current password to verify identity for non-admin users. Password must be at least 12 characters long. If user changes their own password, a new JWT cookie is automatically issued.",
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        username: z.string(),
        password: z.string(),
        old_password: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .output(z.any()),
  putUsersUsernameRole: oc
    .route({
      method: 'PUT',
      path: '/users/{username}/role',
      tags: ['Auth'],
      summary: 'Update user role',
      description:
        "**Access:** Admin role required.\n\nUpdates a user's role. The built-in admin user's role cannot be modified. Requires admin role. Valid roles are defined in the configuration.",
      successDescription: 'Successful Response',
    })
    .input(z.object({ username: z.string(), role: z.string() }))
    .output(z.any()),
  getGo2rtcStreams: oc
    .route({
      method: 'GET',
      path: '/go2rtc/streams',
      tags: ['Camera'],
      summary: 'Go2Rtc Streams',
      description: '**Access:** Any authenticated user.',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  getGo2rtcStreamsStreamName: oc
    .route({
      method: 'GET',
      path: '/go2rtc/streams/{stream_name}',
      tags: ['Camera'],
      summary: 'Go2Rtc Camera Stream',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        stream_name: z.union([
          z.string(),
          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
        ]),
      }),
    )
    .output(z.any()),
  putGo2rtcStreamsStreamName: oc
    .route({
      method: 'PUT',
      path: '/go2rtc/streams/{stream_name}',
      tags: ['Camera'],
      summary: 'Go2Rtc Add Stream',
      description:
        '**Access:** Admin role required.\n\nAdd or update a go2rtc stream configuration.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ stream_name: z.string(), src: z.string().default('').exactOptional() }))
    .output(z.any()),
  deleteGo2rtcStreamsStreamName: oc
    .route({
      method: 'DELETE',
      path: '/go2rtc/streams/{stream_name}',
      tags: ['Camera'],
      summary: 'Go2Rtc Delete Stream',
      description: '**Access:** Admin role required.\n\nDelete a go2rtc stream.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ stream_name: z.string() }))
    .output(z.any()),
  getGo2rtcStreamsStreamNameBitrate: oc
    .route({
      method: 'GET',
      path: '/go2rtc/streams/{stream_name}/bitrate',
      tags: ['Camera'],
      summary: 'Go2Rtc Stream Bitrate',
      description:
        "**Access:** Admin role required.\n\nMeasure a go2rtc stream's bitrate over a few seconds.",
      successDescription: 'Successful Response',
    })
    .input(z.object({ stream_name: z.string() }))
    .output(z.any()),
  getFfprobe: oc
    .route({
      method: 'GET',
      path: '/ffprobe',
      tags: ['Camera'],
      summary: 'Ffprobe',
      description: '**Access:** Admin role required.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        paths: z.string().default('').exactOptional(),
        detailed: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.any()),
  getKeyframeAnalysis: oc
    .route({
      method: 'GET',
      path: '/keyframe_analysis',
      tags: ['Camera'],
      summary: 'Keyframe Analysis',
      description:
        "**Access:** Admin role required.\n\nProbe a camera's record stream and classify its keyframe spacing.\n\nDetects smart/+ codecs and long/variable GOPs that degrade recording.",
      successDescription: 'Successful Response',
    })
    .input(z.object({ camera: z.string().default('').exactOptional() }))
    .output(z.any()),
  getFfprobeSnapshot: oc
    .route({
      method: 'GET',
      path: '/ffprobe/snapshot',
      tags: ['Camera'],
      summary: 'Ffprobe Snapshot',
      description:
        '**Access:** Admin role required.\n\nGet a snapshot from a stream URL using ffmpeg.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        url: z.string().default('').exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
      }),
    )
    .output(z.any()),
  getReolinkDetect: oc
    .route({
      method: 'GET',
      path: '/reolink/detect',
      tags: ['Camera'],
      summary: 'Reolink Detect',
      description:
        "**Access:** Admin role required.\n\nDetect Reolink camera capabilities and recommend optimal protocol.\n\nQueries the Reolink camera API to determine the camera's resolution\nand recommends either http-flv (for 5MP and below) or rtsp (for higher resolutions).",
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        host: z.string().default('').exactOptional(),
        username: z.string().default('').exactOptional(),
        password: z.string().default('').exactOptional(),
      }),
    )
    .output(z.any()),
  getOnvifProbe: oc
    .route({
      method: 'GET',
      path: '/onvif/probe',
      tags: ['Camera'],
      summary: 'Probe ONVIF device',
      description:
        '**Access:** Admin role required.\n\nProbe an ONVIF device to determine capabilities and optionally test available stream URIs. Query params: host (required), port (default 80), username, password, test (boolean), auth_type (basic or digest, default basic).',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        host: z.string().exactOptional(),
        port: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(80)
          .exactOptional(),
        username: z.string().default('').exactOptional(),
        password: z.string().default('').exactOptional(),
        test: z.stringbool().default(false).exactOptional(),
        auth_type: z.string().default('basic').exactOptional(),
      }),
    )
    .output(z.any()),
  deleteCamerasCameraName: oc
    .route({
      method: 'DELETE',
      path: '/cameras/{camera_name}',
      tags: ['Camera'],
      summary: 'Delete Camera',
      description:
        '**Access:** Admin role required.\n\nDelete a camera and all its associated data.\n\nRemoves the camera from config, stops processes, and cleans up\nall database entries and media files.\n\nArgs:\n    camera_name: Name of the camera to delete\n    delete_exports: Whether to also delete exports for this camera',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        camera_name: z.string(),
        delete_exports: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.any()),
  putCameraCameraNameSetFeatureSubCommand: oc
    .route({
      method: 'PUT',
      path: '/camera/{camera_name}/set/{feature}/{sub_command}',
      tags: ['Camera'],
      summary: 'Camera Set',
      description:
        '**Access:** Admin role required.\n\nSet a camera feature state. Use camera_name=\'*\' to target all cameras.\n\nThe value to set is sent in the request body as `{"value": "<value>"}`.\n\n| Feature | Accepted values |\n| --- | --- |\n| `enabled` | `ON`, `OFF` |\n| `detect` | `ON`, `OFF` |\n| `motion` | `ON`, `OFF` |\n| `recordings` | `ON`, `OFF` |\n| `snapshots` | `ON`, `OFF` |\n| `audio` | `ON`, `OFF` |\n| `audio_transcription` | `ON`, `OFF` |\n| `notifications` | `ON`, `OFF` |\n| `review_alerts` | `ON`, `OFF` |\n| `review_detections` | `ON`, `OFF` |\n| `object_descriptions` | `ON`, `OFF` |\n| `review_descriptions` | `ON`, `OFF` |\n| `improve_contrast` | `ON`, `OFF` |\n| `ptz_autotracker` | `ON`, `OFF` |\n| `birdseye` | `ON`, `OFF` |\n| `birdseye_modes` | `CONTINUOUS`, `MOTION`, `ALL_OBJECTS`, `ALERTS`, `DETECTIONS`, `NONE`, or a comma-separated combination |\n| `motion_contour_area` | integer |\n| `motion_threshold` | integer |\n| `motion_mask` | `ON`, `OFF` |\n| `object_mask` | `ON`, `OFF` |\n| `zone` | `ON`, `OFF` |\n| `profile` | a profile name, or `none` to deactivate |\n\n`motion_mask`, `object_mask`, and `zone` require the `sub_command` path\nparameter to be set to the name of the mask or zone. All other features\nreject a sub-command.\n\n`profile` applies globally rather than per camera, so it requires\n`camera_name` to be `*`.\n\nThese features map to the equivalent MQTT topics, which document the\nbehavior of each value in more detail.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        camera_name: z.string(),
        feature: z.string(),
        sub_command: z.union([
          z.string(),
          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
        ]),
        value: z.string().meta({ description: 'The value to set for the feature' }),
      }),
    )
    .output(z.any()),
  putCameraCameraNameSetFeature: oc
    .route({
      method: 'PUT',
      path: '/camera/{camera_name}/set/{feature}',
      tags: ['Camera'],
      summary: 'Camera Set',
      description:
        '**Access:** Admin role required.\n\nSet a camera feature state. Use camera_name=\'*\' to target all cameras.\n\nThe value to set is sent in the request body as `{"value": "<value>"}`.\n\n| Feature | Accepted values |\n| --- | --- |\n| `enabled` | `ON`, `OFF` |\n| `detect` | `ON`, `OFF` |\n| `motion` | `ON`, `OFF` |\n| `recordings` | `ON`, `OFF` |\n| `snapshots` | `ON`, `OFF` |\n| `audio` | `ON`, `OFF` |\n| `audio_transcription` | `ON`, `OFF` |\n| `notifications` | `ON`, `OFF` |\n| `review_alerts` | `ON`, `OFF` |\n| `review_detections` | `ON`, `OFF` |\n| `object_descriptions` | `ON`, `OFF` |\n| `review_descriptions` | `ON`, `OFF` |\n| `improve_contrast` | `ON`, `OFF` |\n| `ptz_autotracker` | `ON`, `OFF` |\n| `birdseye` | `ON`, `OFF` |\n| `birdseye_modes` | `CONTINUOUS`, `MOTION`, `ALL_OBJECTS`, `ALERTS`, `DETECTIONS`, `NONE`, or a comma-separated combination |\n| `motion_contour_area` | integer |\n| `motion_threshold` | integer |\n| `motion_mask` | `ON`, `OFF` |\n| `object_mask` | `ON`, `OFF` |\n| `zone` | `ON`, `OFF` |\n| `profile` | a profile name, or `none` to deactivate |\n\n`motion_mask`, `object_mask`, and `zone` require the `sub_command` path\nparameter to be set to the name of the mask or zone. All other features\nreject a sub-command.\n\n`profile` applies globally rather than per camera, so it requires\n`camera_name` to be `*`.\n\nThese features map to the equivalent MQTT topics, which document the\nbehavior of each value in more detail.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        camera_name: z.string(),
        feature: z.string(),
        sub_command: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        value: z.string().meta({ description: 'The value to set for the feature' }),
      }),
    )
    .output(z.any()),
  getChatTools: oc
    .route({
      method: 'GET',
      path: '/chat/tools',
      tags: ['Chat'],
      summary: 'Get available tools',
      description:
        '**Access:** Admin role required.\n\nReturns OpenAI-compatible tool definitions for function calling.',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  postChatExecute: oc
    .route({
      method: 'POST',
      path: '/chat/execute',
      tags: ['Chat'],
      summary: 'Execute a tool',
      description: '**Access:** Admin role required.\n\nExecute a tool function call from an LLM.',
      successDescription: 'Successful Response',
    })
    .input(ToolExecuteRequestSchema)
    .output(z.any()),
  postChatCompletion: oc
    .route({
      method: 'POST',
      path: '/chat/completion',
      tags: ['Chat'],
      summary: 'Chat completion with tool calling',
      description:
        '**Access:** Admin role required.\n\nSend a chat message to the configured GenAI provider with tool calling support. The LLM can call Frigate tools to answer questions about your cameras and events.',
      successDescription: 'Successful Response',
    })
    .input(ChatCompletionRequestSchema)
    .output(z.any()),
  getVlmMonitor: oc
    .route({
      method: 'GET',
      path: '/vlm/monitor',
      tags: ['Chat'],
      summary: 'Get current VLM watch job',
      description:
        '**Access:** Admin role required.\n\nReturns the current (or most recently completed) VLM watch job.',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  postVlmMonitor: oc
    .route({
      method: 'POST',
      path: '/vlm/monitor',
      tags: ['Chat'],
      summary: 'Start a VLM watch job',
      description:
        '**Access:** Admin role required.\n\nStart monitoring a camera with the vision provider. The VLM analyzes live frames until the specified condition is met, then sends a notification. Only one watch job can run at a time.',
      successDescription: 'Successful Response',
    })
    .input(VLMMonitorRequestSchema)
    .output(z.any()),
  deleteVlmMonitor: oc
    .route({
      method: 'DELETE',
      path: '/vlm/monitor',
      tags: ['Chat'],
      summary: 'Cancel the current VLM watch job',
      description:
        '**Access:** Admin role required.\n\nCancels the running watch job if one exists.',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  getFaces: oc
    .route({
      method: 'GET',
      path: '/faces',
      tags: ['Classification'],
      summary: 'Get all registered faces',
      description:
        '**Access:** Admin role required.\n\nReturns a dictionary mapping face names to lists of image filenames.\n    Each key represents a registered face name, and the value is a list of image\n    files associated with that face. Supported image formats include .webp, .png,\n    .jpg, and .jpeg.',
      successDescription: 'Successful Response',
    })
    .output(FacesResponseSchema),
  postFacesReprocess: oc
    .route({
      method: 'POST',
      path: '/faces/reprocess',
      tags: ['Classification'],
      summary: 'Reprocess a face training image',
      description:
        '**Access:** Admin role required.\n\nReprocesses a face training image to update the prediction.\n    Requires face recognition to be enabled in the configuration. The training file\n    must exist in the faces/train directory. Returns a success response or an error\n    message if face recognition is not enabled or the training file is invalid.',
      successDescription: 'Successful Response',
    })
    .input(z.any())
    .output(z.any()),
  postFacesTrainNameClassify: oc
    .route({
      method: 'POST',
      path: '/faces/train/{name}/classify',
      tags: ['Classification'],
      summary: 'Classify and save a face training image',
      description:
        "**Access:** Admin role required.\n\nAdds a training image to a specific face name for face recognition.\n    Accepts either a training file from the train directory or an event_id to extract\n    the face from. The image is saved to the face's directory and the face classifier\n    is cleared to incorporate the new training data. Returns a success message with\n    the new filename or an error if face recognition is not enabled, the file/event\n    is invalid, or the face cannot be extracted.",
      successDescription: 'Successful Response',
    })
    .input(z.object({ name: z.string() }))
    .output(GenericResponseSchema),
  postFacesNameCreate: oc
    .route({
      method: 'POST',
      path: '/faces/{name}/create',
      tags: ['Classification'],
      summary: 'Create a new face name',
      description:
        '**Access:** Admin role required.\n\nCreates a new folder for a face name in the faces directory.\n    This is used to organize face training images. The face name is sanitized and\n    spaces are replaced with underscores. Returns a success message or an error if\n    face recognition is not enabled.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ name: z.string() }))
    .output(GenericResponseSchema),
  postFacesNameRegister: oc
    .route({
      method: 'POST',
      path: '/faces/{name}/register',
      tags: ['Classification'],
      summary: 'Register a face image',
      description:
        '**Access:** Admin role required.\n\nRegisters a face image for a specific face name by uploading an image file.\n    The uploaded image is processed and added to the face recognition system. Returns a\n    success response with details about the registration, or an error if face recognition\n    is not enabled or the image cannot be processed.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ name: z.string() }))
    .output(GenericResponseSchema),
  postFacesRecognize: oc
    .route({
      method: 'POST',
      path: '/faces/recognize',
      tags: ['Classification'],
      summary: 'Recognize a face from an uploaded image',
      description:
        '**Access:** Admin role required.\n\nRecognizes a face from an uploaded image file by comparing it against\n    registered faces in the system. Returns the recognized face name and confidence score,\n    or an error if face recognition is not enabled or the image cannot be processed.',
      successDescription: 'Successful Response',
    })
    .output(FaceRecognitionResponseSchema),
  postFacesNameReclassify: oc
    .route({
      method: 'POST',
      path: '/faces/{name}/reclassify',
      tags: ['Classification'],
      summary: 'Reclassify a face image to a different name',
      description:
        "**Access:** Admin role required.\n\nMoves a single face image from one person's folder to another.\n    The image is moved and renamed, and the face classifier is cleared to\n    incorporate the change. Returns a success message or an error if the\n    image or target name is invalid.",
      successDescription: 'Successful Response',
    })
    .input(z.object({ name: z.string() }))
    .output(GenericResponseSchema),
  postFacesNameDelete: oc
    .route({
      method: 'POST',
      path: '/faces/{name}/delete',
      tags: ['Classification'],
      summary: 'Delete face images',
      description:
        '**Access:** Admin role required.\n\nDeletes specific face images for a given face name. The image IDs must belong\n    to the specified face folder. To delete an entire face folder, all image IDs in that\n    folder must be sent. Returns a success message or an error if face recognition is not enabled.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        name: z.string(),
        ids: z
          .array(z.string())
          .meta({ description: 'List of image filenames to delete from the face folder' }),
      }),
    )
    .output(GenericResponseSchema),
  putFacesOldNameRename: oc
    .route({
      method: 'PUT',
      path: '/faces/{old_name}/rename',
      tags: ['Classification'],
      summary: 'Rename a face name',
      description:
        '**Access:** Admin role required.\n\nRenames a face name in the system. The old name must exist and the new\n    name must be valid. Returns a success message or an error if face recognition is not enabled.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        old_name: z.string(),
        new_name: z.string().meta({ description: 'New name for the face' }),
      }),
    )
    .output(GenericResponseSchema),
  putLprReprocess: oc
    .route({
      method: 'PUT',
      path: '/lpr/reprocess',
      tags: ['Classification'],
      summary: 'Reprocess a license plate',
      description:
        '**Access:** Admin role required.\n\nReprocesses a license plate image to update the plate.\n    Requires license plate recognition to be enabled in the configuration. The event_id\n    must exist in the database. Returns a success message or an error if license plate\n    recognition is not enabled or the event_id is invalid.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ event_id: z.string() }))
    .output(z.any()),
  putReindex: oc
    .route({
      method: 'PUT',
      path: '/reindex',
      tags: ['Classification'],
      summary: 'Reindex embeddings',
      description:
        '**Access:** Admin role required.\n\nReindexes the embeddings for all tracked objects.\n    Requires semantic search to be enabled in the configuration. Returns a success message or an error if semantic search is not enabled.',
      successDescription: 'Successful Response',
    })
    .output(GenericResponseSchema),
  putAudioTranscribe: oc
    .route({
      method: 'PUT',
      path: '/audio/transcribe',
      tags: ['Classification'],
      summary: 'Transcribe audio',
      description:
        '**Access:** Admin role required.\n\nTranscribes audio from a specific event.\n    Requires audio transcription to be enabled in the configuration. The event_id\n    must exist in the database. Returns a success message or an error if audio transcription is not enabled or the event_id is invalid.',
      successDescription: 'Successful Response',
    })
    .input(AudioTranscriptionBodySchema)
    .output(GenericResponseSchema),
  getClassificationNameDataset: oc
    .route({
      method: 'GET',
      path: '/classification/{name}/dataset',
      tags: ['Classification'],
      summary: 'Get classification dataset',
      description:
        '**Access:** Admin role required.\n\nGets the dataset for a specific classification model.\n    The name must exist in the classification models. Returns a success message or an error if the name is invalid.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ name: z.string() }))
    .output(z.any()),
  getClassificationAttributes: oc
    .route({
      method: 'GET',
      path: '/classification/attributes',
      tags: ['Classification'],
      summary: 'Get custom classification attributes',
      description:
        "**Access:** Authenticated user with access to all cameras.\n\nReturns custom classification attributes for a given object type.\n    Only includes models with classification_type set to 'attribute'.\n    By default returns a flat sorted list of all attribute labels.\n    If group_by_model is true, returns attributes grouped by model name.",
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        object_type: z.string().exactOptional(),
        group_by_model: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.any()),
  getClassificationNameTrain: oc
    .route({
      method: 'GET',
      path: '/classification/{name}/train',
      tags: ['Classification'],
      summary: 'Get classification train images',
      description:
        '**Access:** Admin role required.\n\nGets the train images for a specific classification model.\n    The name must exist in the classification models. Returns a success message or an error if the name is invalid.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ name: z.string() }))
    .output(z.any()),
  postClassificationNameTrain: oc
    .route({
      method: 'POST',
      path: '/classification/{name}/train',
      tags: ['Classification'],
      summary: 'Train a classification model',
      description:
        '**Access:** Admin role required.\n\nTrains a specific classification model.\n    The name must exist in the classification models. Returns a success message or an error if the name is invalid.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ name: z.string() }))
    .output(GenericResponseSchema),
  postClassificationNameDatasetCategoryDelete: oc
    .route({
      method: 'POST',
      path: '/classification/{name}/dataset/{category}/delete',
      tags: ['Classification'],
      summary: 'Delete classification dataset images',
      description:
        '**Access:** Admin role required.\n\nDeletes specific dataset images for a given classification model and category.\n    The image IDs must belong to the specified category. Returns a success message or an error if the name or category is invalid.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ name: z.string(), category: z.string() }))
    .output(GenericResponseSchema),
  postClassificationNameDatasetCategoryReclassify: oc
    .route({
      method: 'POST',
      path: '/classification/{name}/dataset/{category}/reclassify',
      tags: ['Classification'],
      summary: 'Reclassify a dataset image to a different category',
      description:
        '**Access:** Admin role required.\n\nMoves a single dataset image from one category to another.\n    The image is re-saved as PNG in the target category and removed from the source.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ name: z.string(), category: z.string() }))
    .output(GenericResponseSchema),
  putClassificationNameDatasetOldCategoryRename: oc
    .route({
      method: 'PUT',
      path: '/classification/{name}/dataset/{old_category}/rename',
      tags: ['Classification'],
      summary: 'Rename a classification category',
      description:
        '**Access:** Admin role required.\n\nRenames a classification category for a given classification model.\n    The old category must exist and the new name must be valid. Returns a success message or an error if the name is invalid.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ name: z.string(), old_category: z.string() }))
    .output(GenericResponseSchema),
  postClassificationNameDatasetCategorize: oc
    .route({
      method: 'POST',
      path: '/classification/{name}/dataset/categorize',
      tags: ['Classification'],
      summary: 'Categorize a classification image',
      description:
        '**Access:** Admin role required.\n\nCategorizes a specific classification image for a given classification model and category.\n    The image must exist in the specified category. Returns a success message or an error if the name or category is invalid.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ name: z.string() }))
    .output(GenericResponseSchema),
  postClassificationNameDatasetCategoryCreate: oc
    .route({
      method: 'POST',
      path: '/classification/{name}/dataset/{category}/create',
      tags: ['Classification'],
      summary: 'Create an empty classification category folder',
      description:
        "**Access:** Admin role required.\n\nCreates an empty folder for a classification category.\n    This is used to create folders for categories that don't have images yet.\n    Returns a success message or an error if the name is invalid.",
      successDescription: 'Successful Response',
    })
    .input(z.object({ name: z.string(), category: z.string() }))
    .output(GenericResponseSchema),
  postClassificationNameTrainDelete: oc
    .route({
      method: 'POST',
      path: '/classification/{name}/train/delete',
      tags: ['Classification'],
      summary: 'Delete classification train images',
      description:
        '**Access:** Admin role required.\n\nDeletes specific train images for a given classification model.\n    The image IDs must belong to the specified train folder. Returns a success message or an error if the name is invalid.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ name: z.string() }))
    .output(GenericResponseSchema),
  postClassificationGenerateExamplesState: oc
    .route({
      method: 'POST',
      path: '/classification/generate_examples/state',
      tags: ['Classification'],
      summary: 'Generate state classification examples',
      description:
        '**Access:** Admin role required.\n\nGenerate examples for state classification.',
      successDescription: 'Successful Response',
    })
    .input(GenerateStateExamplesBodySchema)
    .output(GenericResponseSchema),
  postClassificationGenerateExamplesObject: oc
    .route({
      method: 'POST',
      path: '/classification/generate_examples/object',
      tags: ['Classification'],
      summary: 'Generate object classification examples',
      description:
        '**Access:** Admin role required.\n\nGenerate examples for object classification.',
      successDescription: 'Successful Response',
    })
    .input(GenerateObjectExamplesBodySchema)
    .output(GenericResponseSchema),
  deleteClassificationName: oc
    .route({
      method: 'DELETE',
      path: '/classification/{name}',
      tags: ['Classification'],
      summary: 'Delete a classification model',
      description:
        '**Access:** Admin role required.\n\nDeletes a specific classification model and all its associated data.\n    Works even if the model is not in the config (e.g., partially created during wizard).\n    Returns a success message.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ name: z.string() }))
    .output(GenericResponseSchema),
  getReview: oc
    .route({
      method: 'GET',
      path: '/review',
      tags: ['Review'],
      summary: 'Review',
      description: '**Access:** Any authenticated user.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        cameras: z.string().default('all').exactOptional(),
        labels: z.string().default('all').exactOptional(),
        zones: z.string().default('all').exactOptional(),
        reviewed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        severity: SeverityEnumSchema.exactOptional(),
        before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(z.array(ReviewSegmentResponseSchema)),
  getReviewIds: oc
    .route({
      method: 'GET',
      path: '/review_ids',
      tags: ['Review'],
      summary: 'Review Ids',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ ids: z.string() }))
    .output(z.array(ReviewSegmentResponseSchema)),
  getReviewSummary: oc
    .route({
      method: 'GET',
      path: '/review/summary',
      tags: ['Review'],
      summary: 'Review Summary',
      description: '**Access:** Any authenticated user.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        cameras: z.string().default('all').exactOptional(),
        labels: z.string().default('all').exactOptional(),
        zones: z.string().default('all').exactOptional(),
        timezone: z.string().default('UTC').exactOptional(),
      }),
    )
    .output(ReviewSummaryResponseSchema),
  postReviewsViewed: oc
    .route({
      method: 'POST',
      path: '/reviews/viewed',
      tags: ['Review'],
      summary: 'Set Multiple Reviewed',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      successDescription: 'Successful Response',
    })
    .input(ReviewModifyMultipleBodySchema)
    .output(GenericResponseSchema),
  postReviewsDelete: oc
    .route({
      method: 'POST',
      path: '/reviews/delete',
      tags: ['Review'],
      summary: 'Delete Reviews',
      description: '**Access:** Admin role required.',
      successDescription: 'Successful Response',
    })
    .input(ReviewModifyMultipleBodySchema)
    .output(GenericResponseSchema),
  getReviewActivityMotion: oc
    .route({
      method: 'GET',
      path: '/review/activity/motion',
      tags: ['Review'],
      summary: 'Motion Activity',
      description: '**Access:** Any authenticated user.\n\nGet motion and audio activity.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        cameras: z.string().default('all').exactOptional(),
        before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        scale: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(30)
          .exactOptional(),
      }),
    )
    .output(z.array(ReviewActivityMotionResponseSchema)),
  getReviewEventEventId: oc
    .route({
      method: 'GET',
      path: '/review/event/{event_id}',
      tags: ['Review'],
      summary: 'Get Review From Event',
      description: '**Access:** Any authenticated user.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ event_id: z.string() }))
    .output(ReviewSegmentResponseSchema),
  getReviewReviewId: oc
    .route({
      method: 'GET',
      path: '/review/{review_id}',
      tags: ['Review'],
      summary: 'Get Review',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ review_id: z.string() }))
    .output(ReviewSegmentResponseSchema),
  putReviewReviewIdRegenerateDescription: oc
    .route({
      method: 'PUT',
      path: '/review/{review_id}/regenerate_description',
      tags: ['Review'],
      summary: 'Generate a review item description',
      description:
        "**Access:** Admin role required.\n\nRe-runs a review item through the GenAI descriptions process.\n    Frames are always taken from recordings, and both alerts and detections are\n    accepted regardless of the camera's GenAI alerts/detections toggles.",
      successDescription: 'Successful Response',
    })
    .input(z.object({ review_id: z.string() }))
    .output(GenericResponseSchema),
  deleteReviewReviewIdViewed: oc
    .route({
      method: 'DELETE',
      path: '/review/{review_id}/viewed',
      tags: ['Review'],
      summary: 'Set Not Reviewed',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ review_id: z.string() }))
    .output(GenericResponseSchema),
  postReviewSummarizeStartStartTsEndEndTs: oc
    .route({
      method: 'POST',
      path: '/review/summarize/start/{start_ts}/end/{end_ts}',
      tags: ['Review'],
      summary: 'Generate Review Summary',
      description:
        '**Access:** Authenticated user with access to all cameras.\n\nUse GenAI to summarize review items over a period of time.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        start_ts: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        end_ts: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    )
    .output(z.any()),
  get: oc.route({
    method: 'GET',
    path: '/',
    tags: ['App'],
    summary: 'Is Healthy',
    description: '**Access:** Public — no authentication required.',
    successDescription: 'Successful Response',
  }),
  getConfigSchemaJson: oc
    .route({
      method: 'GET',
      path: '/config/schema.json',
      tags: ['App'],
      summary: 'Config Schema',
      description: '**Access:** Public — no authentication required.',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  getVersion: oc.route({
    method: 'GET',
    path: '/version',
    tags: ['App'],
    summary: 'Version',
    description: '**Access:** Public — no authentication required.',
    successDescription: 'Successful Response',
  }),
  getStats: oc
    .route({
      method: 'GET',
      path: '/stats',
      tags: ['App'],
      summary: 'Stats',
      description: '**Access:** Any authenticated user.',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  getStatsHistory: oc
    .route({
      method: 'GET',
      path: '/stats/history',
      tags: ['App'],
      summary: 'Stats History',
      description: '**Access:** Admin role required.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ keys: z.string().exactOptional() }))
    .output(z.any()),
  getMetrics: oc
    .route({
      method: 'GET',
      path: '/metrics',
      tags: ['App'],
      summary: 'Metrics',
      description:
        '**Access:** Admin role required.\n\nExpose Prometheus metrics endpoint and update metrics with latest stats',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  getGenaiModels: oc
    .route({
      method: 'GET',
      path: '/genai/models',
      tags: ['App'],
      summary: 'List available GenAI models',
      description:
        '**Access:** Admin role required.\n\nReturns available models for each configured GenAI provider.',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  getGenaiRoles: oc
    .route({
      method: 'GET',
      path: '/genai/roles',
      tags: ['App'],
      summary: 'Get the model assigned to each GenAI role',
      description:
        '**Access:** Admin role required.\n\nReturns the selected model and its context size for each configured GenAI role. Reads only what the client saved when it initialized, so the provider is not queried for its model list.',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  postGenaiProbe: oc
    .route({
      method: 'POST',
      path: '/genai/probe',
      tags: ['App'],
      summary: 'Probe a GenAI provider without saving config',
      description:
        '**Access:** Admin role required.\n\nBuilds a transient client from the request body and returns its available models. Used to validate provider credentials in the UI before saving the configuration.',
      successDescription: 'Successful Response',
    })
    .input(GenAIProbeBodySchema)
    .output(z.any()),
  getConfig: oc
    .route({
      method: 'GET',
      path: '/config',
      tags: ['App'],
      summary: 'Config',
      description: '**Access:** Any authenticated user.',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  getProfiles: oc
    .route({
      method: 'GET',
      path: '/profiles',
      tags: ['App'],
      summary: 'Get Profiles',
      description:
        '**Access:** Any authenticated user.\n\nList all available profiles and the currently active profile.',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  getProfileActive: oc
    .route({
      method: 'GET',
      path: '/profile/active',
      tags: ['App'],
      summary: 'Get Active Profile',
      description: '**Access:** Admin role required.\n\nGet the currently active profile.',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  getFfmpegPresets: oc
    .route({
      method: 'GET',
      path: '/ffmpeg/presets',
      tags: ['App'],
      summary: 'Ffmpeg Presets',
      description:
        '**Access:** Admin role required.\n\nReturn available ffmpeg preset keys for config UI usage.',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  getConfigRawPaths: oc
    .route({
      method: 'GET',
      path: '/config/raw_paths',
      tags: ['App'],
      summary: 'Config Raw Paths',
      description:
        '**Access:** Admin role required.\n\nAdmin-only endpoint that returns camera paths and go2rtc streams without credential masking.',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  getConfigRaw: oc
    .route({
      method: 'GET',
      path: '/config/raw',
      tags: ['App'],
      summary: 'Config Raw',
      description: '**Access:** Admin role required.',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  postConfigSave: oc
    .route({
      method: 'POST',
      path: '/config/save',
      tags: ['App'],
      summary: 'Config Save',
      description: '**Access:** Admin role required.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ save_option: z.string() }))
    .output(z.any()),
  putConfigSet: oc
    .route({
      method: 'PUT',
      path: '/config/set',
      tags: ['App'],
      summary: 'Config Set',
      description: '**Access:** Admin role required.',
      successDescription: 'Successful Response',
    })
    .input(AppConfigSetBodySchema)
    .output(z.any()),
  getVainfo: oc
    .route({
      method: 'GET',
      path: '/vainfo',
      tags: ['App'],
      summary: 'Vainfo',
      description: '**Access:** Any authenticated user.',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  getNvinfo: oc
    .route({
      method: 'GET',
      path: '/nvinfo',
      tags: ['App'],
      summary: 'Nvinfo',
      description: '**Access:** Any authenticated user.',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  getLogsService: oc
    .route({
      method: 'GET',
      path: '/logs/{service}',
      tags: ['App', 'Logs'],
      summary: 'Logs',
      description:
        '**Access:** Admin role required.\n\nGet logs for the requested service (frigate/nginx/go2rtc)',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        service: z.enum(['frigate', 'nginx', 'go2rtc']),
        download: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        stream: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .default(false)
              .nullable(),
          )
          .exactOptional(),
        start: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .default(0)
              .nullable(),
          )
          .exactOptional(),
        end: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(z.any()),
  postRestart: oc
    .route({
      method: 'POST',
      path: '/restart',
      tags: ['App'],
      summary: 'Restart',
      description: '**Access:** Admin role required.',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  postMediaSync: oc
    .route({
      method: 'POST',
      path: '/media/sync',
      tags: ['App'],
      summary: 'Start media sync job',
      description:
        '**Access:** Admin role required.\n\nStart an asynchronous media sync job to find and (optionally) remove orphaned media files.\n    Returns 202 with job details when queued, or 409 if a job is already running.',
      successDescription: 'Successful Response',
    })
    .input(MediaSyncBodySchema)
    .output(z.any()),
  getMediaSyncCurrent: oc
    .route({
      method: 'GET',
      path: '/media/sync/current',
      tags: ['App'],
      summary: 'Get current media sync job',
      description:
        '**Access:** Admin role required.\n\nRetrieve the current running media sync job, if any. Returns the job details\n    or null when no job is active.',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  getMediaSyncStatusJobId: oc
    .route({
      method: 'GET',
      path: '/media/sync/status/{job_id}',
      tags: ['App'],
      summary: 'Get media sync job status',
      description:
        '**Access:** Admin role required.\n\nGet status and results for the specified media sync job id. Returns 200 with\n    job details including results, or 404 if the job is not found.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ job_id: z.string() }))
    .output(z.any()),
  getLabels: oc
    .route({
      method: 'GET',
      path: '/labels',
      tags: ['App'],
      summary: 'Get Labels',
      description: '**Access:** Any authenticated user.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ camera: z.string().default('').exactOptional() }))
    .output(z.any()),
  getSubLabels: oc
    .route({
      method: 'GET',
      path: '/sub_labels',
      tags: ['App'],
      summary: 'Get Sub Labels',
      description: '**Access:** Any authenticated user.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        split_joined: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(z.any()),
  getCategorizedObjectNames: oc
    .route({
      method: 'GET',
      path: '/categorized_object_names',
      tags: ['App'],
      summary: 'Get known object names by object type',
      description:
        '**Access:** Any authenticated user.\n\nReturns the sub labels and attributes this install can attach,\n    grouped by object type. Unlike /sub_labels, which reflects what has already been\n    detected, this reads the config and model files, so it covers recognized face\n    names, named license plates, custom object classification categories, and the\n    detector attributes of tracked objects.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        object_type: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
      }),
    )
    .output(z.any()),
  getAudioLabels: oc
    .route({
      method: 'GET',
      path: '/audio_labels',
      tags: ['App'],
      summary: 'Get Audio Labels',
      description: '**Access:** Admin role required.',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  getPlusModels: oc
    .route({
      method: 'GET',
      path: '/plus/models',
      tags: ['App'],
      summary: 'Plusmodels',
      description: '**Access:** Any authenticated user.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({ filterByCurrentModelDetector: z.stringbool().default(false).exactOptional() }),
    )
    .output(z.any()),
  postPlusValidate: oc
    .route({
      method: 'POST',
      path: '/plus/validate',
      tags: ['App'],
      summary: 'Validate Plus Key',
      description:
        '**Access:** Admin role required.\n\nValidate the configured Frigate+ API key with the Frigate+ server.',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  getRecognizedLicensePlates: oc
    .route({
      method: 'GET',
      path: '/recognized_license_plates',
      tags: ['App'],
      summary: 'Get Recognized License Plates',
      description: '**Access:** Any authenticated user.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        split_joined: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(z.any()),
  getTimeline: oc
    .route({
      method: 'GET',
      path: '/timeline',
      tags: ['App'],
      summary: 'Timeline',
      description: '**Access:** Any authenticated user.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        camera: z.string().default('all').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        source_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
      }),
    )
    .output(z.any()),
  getTimelineHourly: oc
    .route({
      method: 'GET',
      path: '/timeline/hourly',
      tags: ['App'],
      summary: 'Hourly Timeline',
      description: '**Access:** Any authenticated user.\n\nGet hourly summary for timeline.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        cameras: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default('all')
          .exactOptional(),
        labels: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default('all')
          .exactOptional(),
        after: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        before: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .default(200)
              .nullable(),
          )
          .exactOptional(),
        timezone: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default('UTC')
          .exactOptional(),
      }),
    )
    .output(z.any()),
  getPreviewCameraNameStartStartTsEndEndTs: oc
    .route({
      method: 'GET',
      path: '/preview/{camera_name}/start/{start_ts}/end/{end_ts}',
      tags: ['Preview'],
      summary: 'Get preview clips for time range',
      description:
        "**Access:** Any authenticated user.\n\nGets all preview clips for a specified camera and time range.\n    Returns a list of preview video clips that overlap with the requested time period,\n    ordered by start time. Use camera_name='all' to get previews from all cameras.\n    Returns an error if no previews are found.",
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        camera_name: z.string(),
        start_ts: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        end_ts: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    )
    .output(z.array(PreviewModelSchema)),
  getPreviewYearMonthDayHourCameraNameTzName: oc
    .route({
      method: 'GET',
      path: '/preview/{year_month}/{day}/{hour}/{camera_name}/{tz_name}',
      tags: ['Preview'],
      summary: 'Get preview clips for specific hour',
      description:
        "**Access:** Any authenticated user.\n\nGets all preview clips for a specific hour in a given timezone.\n    Converts the provided date/time from the specified timezone to UTC and retrieves\n    all preview clips for that hour. Use camera_name='all' to get previews from all cameras.\n    The tz_name should be a timezone like 'America/New_York' (use commas instead of slashes).",
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        year_month: z.string(),
        day: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        hour: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        camera_name: z.string(),
        tz_name: z.string(),
      }),
    )
    .output(z.array(PreviewModelSchema)),
  getPreviewCameraNameStartStartTsEndEndTsFrames: oc
    .route({
      method: 'GET',
      path: '/preview/{camera_name}/start/{start_ts}/end/{end_ts}/frames',
      tags: ['Preview'],
      summary: 'Get cached preview frame filenames',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nGets a list of cached preview frame filenames for a specific camera and time range.\n    Returns an array of filenames for preview frames that fall within the specified time period,\n    sorted in chronological order. These are individual frame images cached for quick preview display.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        camera_name: z.union([
          z.string(),
          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
        ]),
        start_ts: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        end_ts: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    )
    .output(z.array(z.string())),
  getNotificationsPubkey: oc
    .route({
      method: 'GET',
      path: '/notifications/pubkey',
      tags: ['Notifications'],
      summary: 'Get VAPID public key',
      description:
        '**Access:** Any authenticated user.\n\nGets the VAPID public key for the notifications.\n    Returns the public key or an error if notifications are not enabled.',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  postNotificationsRegister: oc
    .route({
      method: 'POST',
      path: '/notifications/register',
      tags: ['Notifications'],
      summary: 'Register notifications',
      description:
        '**Access:** Any authenticated user.\n\nRegisters a notifications subscription.\n    Returns a success message or an error if the subscription is not provided.',
      successDescription: 'Successful Response',
    })
    .input(z.any())
    .output(z.any()),
  getExports: oc
    .route({
      method: 'GET',
      path: '/exports',
      tags: ['Export'],
      summary: 'Get exports',
      description:
        '**Access:** Any authenticated user.\n\nGets all exports from the database for cameras the user has access to.\n    Returns a list of exports ordered by date (most recent first).',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        export_case_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        cameras: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default('all')
          .exactOptional(),
        start_date: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        end_date: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(ExportModelSchema)),
  getCases: oc
    .route({
      method: 'GET',
      path: '/cases',
      tags: ['Export'],
      summary: 'Get export cases',
      description:
        '**Access:** Any authenticated user.\n\nGets all export cases from the database.',
      successDescription: 'Successful Response',
    })
    .output(z.array(ExportCaseModelSchema)),
  postCases: oc
    .route({
      method: 'POST',
      path: '/cases',
      tags: ['Export'],
      summary: 'Create export case',
      description: '**Access:** Admin role required.\n\nCreates a new export case.',
      successDescription: 'Successful Response',
    })
    .input(ExportCaseCreateBodySchema)
    .output(ExportCaseModelSchema),
  getCasesCaseId: oc
    .route({
      method: 'GET',
      path: '/cases/{case_id}',
      tags: ['Export'],
      summary: 'Get a single export case',
      description: '**Access:** Any authenticated user.\n\nGets a specific export case by ID.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ case_id: z.string() }))
    .output(ExportCaseModelSchema),
  deleteCasesCaseId: oc
    .route({
      method: 'DELETE',
      path: '/cases/{case_id}',
      tags: ['Export'],
      summary: 'Delete export case',
      description:
        '**Access:** Admin role required.\n\nDeletes an export case.\n    Exports that reference this case will have their export_case set to null.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        case_id: z.string(),
        delete_exports: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(GenericResponseSchema),
  patchCasesCaseId: oc
    .route({
      method: 'PATCH',
      path: '/cases/{case_id}',
      tags: ['Export'],
      summary: 'Update export case',
      description: '**Access:** Admin role required.\n\nUpdates an existing export case.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        case_id: z.string(),
        name: z
          .union([z.string().max(100), z.null()])
          .meta({ description: 'Updated friendly name of the export case' })
          .exactOptional(),
        description: z
          .union([z.string(), z.null()])
          .meta({ description: 'Updated description of the export case' })
          .exactOptional(),
      }),
    )
    .output(GenericResponseSchema),
  getCasesCaseIdDownload: oc
    .route({
      method: 'GET',
      path: '/cases/{case_id}/download',
      tags: ['Export'],
      summary: 'Download export case as zip',
      description:
        "**Access:** Any authenticated user.\n\nStreams a zip archive containing every completed export's mp4 for the given case.",
      successDescription: 'Successful Response',
    })
    .input(z.object({ case_id: z.string() }))
    .output(z.any()),
  getJobsExport: oc
    .route({
      method: 'GET',
      path: '/jobs/export',
      tags: ['Export'],
      summary: 'Get active export jobs',
      description: '**Access:** Any authenticated user.\n\nGets queued and running export jobs.',
      successDescription: 'Successful Response',
    })
    .output(z.array(ExportJobModelSchema)),
  getJobsExportExportId: oc
    .route({
      method: 'GET',
      path: '/jobs/export/{export_id}',
      tags: ['Export'],
      summary: 'Get export job status',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nGets queued, running, or completed status for a specific export job.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ export_id: z.string() }))
    .output(ExportJobModelSchema),
  postExportsBatch: oc
    .route({
      method: 'POST',
      path: '/exports/batch',
      tags: ['Export'],
      summary: 'Start recording export batch',
      description:
        '**Access:** Any authenticated user.\n\nStarts recording exports for a batch of items, each with its own camera and time range, and assigns them to a single export case. Attaching to an existing case is temporarily admin-only until case-level ACLs exist.',
      successDescription: 'Successful Response',
    })
    .input(BatchExportBodySchema)
    .output(BatchExportResponseSchema),
  postExportCameraNameStartStartTimeEndEndTime: oc
    .route({
      method: 'POST',
      path: '/export/{camera_name}/start/{start_time}/end/{end_time}',
      tags: ['Export'],
      summary: 'Start recording export',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nStarts an export of a recording for the specified time range.\n    The export can be from recordings or preview footage. Returns the export ID if\n    successful, or an error message if the camera is invalid or no recordings/previews\n    are found for the time range.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        camera_name: z.union([
          z.string(),
          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
        ]),
        start_time: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        end_time: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        source: PlaybackSourceEnumSchema.exactOptional(),
        name: z.union([z.string().max(256), z.null()]).exactOptional(),
        image_path: z.string().exactOptional(),
        export_case_id: z
          .union([z.string().max(30), z.null()])
          .meta({ description: 'ID of the export case to assign this export to' })
          .exactOptional(),
        chapters: z
          .union([ChaptersEnumSchema, z.null()])
          .meta({
            description:
              "Optional chapter metadata to embed in the export. When omitted, the camera's configured export chapter mode is used.",
          })
          .exactOptional(),
        stream: ExportStreamEnumSchema.exactOptional(),
      }),
    )
    .output(StartExportResponseSchema),
  patchExportEventIdRename: oc
    .route({
      method: 'PATCH',
      path: '/export/{event_id}/rename',
      tags: ['Export'],
      summary: 'Rename export',
      description:
        '**Access:** Admin role required.\n\nRenames an export.\n    NOTE: This changes the friendly name of the export, not the filename.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ event_id: z.string(), name: z.string().max(256) }))
    .output(GenericResponseSchema),
  postExportCustomCameraNameStartStartTimeEndEndTime: oc
    .route({
      method: 'POST',
      path: '/export/custom/{camera_name}/start/{start_time}/end/{end_time}',
      tags: ['Export'],
      summary: 'Start custom recording export',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nStarts an export of a recording for the specified time range using custom FFmpeg arguments.\n    The export can be from recordings or preview footage. Returns the export ID if\n    successful, or an error message if the camera is invalid or no recordings/previews\n    are found for the time range. If ffmpeg_input_args and ffmpeg_output_args are not provided,\n    defaults to timelapse export settings.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        camera_name: z.union([
          z.string(),
          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
        ]),
        start_time: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        end_time: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        source: PlaybackSourceEnumSchema.exactOptional(),
        name: z.string().max(256).exactOptional(),
        image_path: z.string().exactOptional(),
        export_case_id: z
          .union([z.string().max(30), z.null()])
          .meta({ description: 'ID of the export case to assign this export to' })
          .exactOptional(),
        ffmpeg_input_args: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Custom FFmpeg input arguments. If not provided, defaults to timelapse input args.',
          })
          .exactOptional(),
        ffmpeg_output_args: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Custom FFmpeg output arguments. If not provided, defaults to timelapse output args.',
          })
          .exactOptional(),
        cpu_fallback: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If true, retry export without hardware acceleration if the initial export fails.',
          })
          .exactOptional(),
      }),
    )
    .output(StartExportResponseSchema),
  getExportsExportId: oc
    .route({
      method: 'GET',
      path: '/exports/{export_id}',
      tags: ['Export'],
      summary: 'Get a single export',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nGets a specific export by ID. The user must have access to the camera\n    associated with the export.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ export_id: z.string() }))
    .output(ExportModelSchema),
  postExportsDelete: oc
    .route({
      method: 'POST',
      path: '/exports/delete',
      tags: ['Export'],
      summary: 'Bulk delete exports',
      description:
        '**Access:** Admin role required.\n\nDeletes one or more exports by ID. All IDs must exist and none can be in-progress.',
      successDescription: 'Successful Response',
    })
    .input(ExportBulkDeleteBodySchema)
    .output(GenericResponseSchema),
  postExportsReassign: oc
    .route({
      method: 'POST',
      path: '/exports/reassign',
      tags: ['Export'],
      summary: 'Bulk reassign exports to a case',
      description:
        '**Access:** Admin role required.\n\nAssigns or unassigns one or more exports to/from a case. All IDs must exist.',
      successDescription: 'Successful Response',
    })
    .input(ExportBulkReassignBodySchema)
    .output(GenericResponseSchema),
  getHardwareProbe: oc
    .route({
      method: 'GET',
      path: '/hardware/probe',
      tags: ['Hardware'],
      summary: 'Probe Hardware',
      description:
        '**Access:** Admin role required.\n\nGet the object detection hardware attached to this system.\n\nArgs:\n    refresh: Probe again instead of returning the cached result\n\nReturns:\n    Every kind of detection hardware that was found',
      successDescription: 'Successful Response',
    })
    .input(z.object({ refresh: z.stringbool().default(false).exactOptional() }))
    .output(z.array(DetectionHardwareSchema)),
  getHardwareHwaccel: oc
    .route({
      method: 'GET',
      path: '/hardware/hwaccel',
      tags: ['Hardware'],
      summary: 'Hwaccel Recommendation',
      description:
        "**Access:** Admin role required.\n\nGet the hardware decoding this system can do.\n\nArgs:\n    detector: Hardware key of the detection hardware in use, which biases\n        the recommendation toward that hardware's GPU\n    codecs: Comma separated codecs of the streams that will be decoded,\n        used to drop families that cannot decode one of them\n\nReturns:\n    The recommended family (empty when none fits) and every usable family",
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        detector: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        codecs: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
      }),
    )
    .output(HwaccelRecommendationSchema),
  getNotices: oc
    .route({
      method: 'GET',
      path: '/notices',
      tags: ['Notices'],
      summary: 'Get Notices',
      description:
        '**Access:** Admin role required.\n\nGet notices, most severe first.\n\nArgs:\n    include_hidden: Also return acknowledged and muted notices, for the\n        hidden list\n\nReturns:\n    The notices',
      successDescription: 'Successful Response',
    })
    .input(z.object({ include_hidden: z.stringbool().default(false).exactOptional() }))
    .output(z.any()),
  getNoticesStats: oc
    .route({
      method: 'GET',
      path: '/notices/stats',
      tags: ['Notices'],
      summary: 'Get Notice Stats',
      description:
        '**Access:** Admin role required.\n\nGet lifetime occurrence counts per notice kind.',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  getNoticesMutedChecks: oc
    .route({
      method: 'GET',
      path: '/notices/muted_checks',
      tags: ['Notices'],
      summary: 'Get Muted Checks',
      description:
        '**Access:** Admin role required.\n\nGet the muted config and stream check rows, newest first.',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  deleteNoticesHidden: oc
    .route({
      method: 'DELETE',
      path: '/notices/hidden',
      tags: ['Notices'],
      summary: 'Unhide All Notices',
      description:
        '**Access:** Admin role required.\n\nShow every acknowledged and muted notice and check row again.',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  postNoticesNoticeIdAcknowledge: oc
    .route({
      method: 'POST',
      path: '/notices/{notice_id}/acknowledge',
      tags: ['Notices'],
      summary: 'Acknowledge Notice',
      description:
        '**Access:** Admin role required.\n\nHide a notice until it happens again.\n\nConfig and stream check rows and the update notice never repeat, so they\ncan only be muted.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ notice_id: z.string() }))
    .output(z.any()),
  postNoticesNoticeIdMute: oc
    .route({
      method: 'POST',
      path: '/notices/{notice_id}/mute',
      tags: ['Notices'],
      summary: 'Mute Notice',
      description:
        '**Access:** Admin role required.\n\nHide a notice or a config or stream check row for good.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ notice_id: z.string() }))
    .output(z.any()),
  deleteNoticesNoticeIdHidden: oc
    .route({
      method: 'DELETE',
      path: '/notices/{notice_id}/hidden',
      tags: ['Notices'],
      summary: 'Unhide Notice',
      description:
        '**Access:** Admin role required.\n\nShow an acknowledged or muted notice or check row again.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ notice_id: z.string() }))
    .output(z.any()),
  getEvents: oc
    .route({
      method: 'GET',
      path: '/events',
      tags: ['Events'],
      summary: 'Get events',
      description: '**Access:** Any authenticated user.\n\nReturns a list of events.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        camera: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default('all')
          .exactOptional(),
        cameras: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default('all')
          .exactOptional(),
        label: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default('all')
          .exactOptional(),
        labels: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default('all')
          .exactOptional(),
        sub_label: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default('all')
          .exactOptional(),
        sub_labels: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default('all')
          .exactOptional(),
        attributes: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default('all')
          .exactOptional(),
        zone: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default('all')
          .exactOptional(),
        zones: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default('all')
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .default(100)
              .nullable(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .default(0)
              .nullable(),
          )
          .exactOptional(),
        after: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        before: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        time_range: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default('00:00,24:00')
          .exactOptional(),
        has_clip: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        has_snapshot: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        in_progress: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        include_thumbnails: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .default(1)
              .nullable(),
          )
          .exactOptional(),
        min_score: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        max_score: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        min_speed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        max_speed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        recognized_license_plate: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default('all')
          .exactOptional(),
        is_submitted: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        min_length: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        max_length: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        event_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        sort: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        timezone: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default('UTC')
          .exactOptional(),
      }),
    )
    .output(z.array(EventResponseSchema)),
  getEventsExplore: oc
    .route({
      method: 'GET',
      path: '/events/explore',
      tags: ['Events'],
      summary: 'Get summary of objects',
      description:
        '**Access:** Any authenticated user.\n\nGets a summary of objects from the database.\n    Returns a list of objects with a max of `limit` objects for each label.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
      }),
    )
    .output(z.array(EventResponseSchema)),
  getEventIds: oc
    .route({
      method: 'GET',
      path: '/event_ids',
      tags: ['Events'],
      summary: 'Get events by ids',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nGets events by a list of ids.\n    Returns a list of events.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ ids: z.string() }))
    .output(z.array(EventResponseSchema)),
  getEventsSearch: oc
    .route({
      method: 'GET',
      path: '/events/search',
      tags: ['Events'],
      summary: 'Search events',
      description:
        '**Access:** Any authenticated user.\n\nSearches for events in the database.\n    Returns a list of events.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        query: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        event_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        search_type: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default('thumbnail')
          .exactOptional(),
        include_thumbnails: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .default(1)
              .nullable(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .default(50)
              .nullable(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .default(0)
              .nullable(),
          )
          .exactOptional(),
        cameras: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default('all')
          .exactOptional(),
        labels: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default('all')
          .exactOptional(),
        sub_labels: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default('all')
          .exactOptional(),
        attributes: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default('all')
          .exactOptional(),
        zones: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default('all')
          .exactOptional(),
        after: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        before: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        time_range: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default('00:00,24:00')
          .exactOptional(),
        has_clip: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        has_snapshot: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        is_submitted: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        timezone: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default('UTC')
          .exactOptional(),
        min_score: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        max_score: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        min_speed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        max_speed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        recognized_license_plate: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default('all')
          .exactOptional(),
        sort: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
      }),
    )
    .output(z.any()),
  getEventsSummary: oc
    .route({
      method: 'GET',
      path: '/events/summary',
      tags: ['Events'],
      summary: 'Events Summary',
      description: '**Access:** Any authenticated user.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        timezone: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default('UTC')
          .exactOptional(),
        has_clip: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        has_snapshot: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(z.any()),
  getEventsEventId: oc
    .route({
      method: 'GET',
      path: '/events/{event_id}',
      tags: ['Events'],
      summary: 'Get event by id',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nGets an event by its id.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ event_id: z.string() }))
    .output(EventResponseSchema),
  deleteEventsEventId: oc
    .route({
      method: 'DELETE',
      path: '/events/{event_id}',
      tags: ['Events'],
      summary: 'Delete event',
      description:
        '**Access:** Admin role required.\n\nDeletes an event from the database.\n    Returns a success message or an error if the event is not found.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ event_id: z.string() }))
    .output(GenericResponseSchema),
  postEventsEventIdPlus: oc
    .route({
      method: 'POST',
      path: '/events/{event_id}/plus',
      tags: ['Events'],
      summary: 'Send event to Frigate+',
      description:
        '**Access:** Admin role required.\n\nSends an event to Frigate+.\n    Returns a success message or an error if the event is not found.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({ event_id: z.string(), include_annotation: z.int().default(1).exactOptional() }),
    )
    .output(EventUploadPlusResponseSchema),
  putEventsEventIdFalsePositive: oc
    .route({
      method: 'PUT',
      path: '/events/{event_id}/false_positive',
      tags: ['Events'],
      summary: 'Submit false positive to Frigate+',
      description:
        '**Access:** Admin role required.\n\nSubmit an event as a false positive to Frigate+.\n    This endpoint is the same as the standard Frigate+ submission endpoint,\n    but is specifically for marking an event as a false positive.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ event_id: z.string() }))
    .output(EventUploadPlusResponseSchema),
  postEventsEventIdSubLabel: oc
    .route({
      method: 'POST',
      path: '/events/{event_id}/sub_label',
      tags: ['Events'],
      summary: 'Set event sub label',
      description:
        "**Access:** Admin role required.\n\nSets an event's sub label.\n    Returns a success message or an error if the event is not found.",
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        event_id: z.string(),
        subLabel: z.string().max(100),
        subLabelScore: z.union([z.number().gt(0).max(1), z.null()]).exactOptional(),
        camera: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .output(GenericResponseSchema),
  postEventsEventIdRecognizedLicensePlate: oc
    .route({
      method: 'POST',
      path: '/events/{event_id}/recognized_license_plate',
      tags: ['Events'],
      summary: 'Set event license plate',
      description:
        "**Access:** Admin role required.\n\nSets an event's license plate.\n    Returns a success message or an error if the event is not found.",
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        event_id: z.string(),
        recognizedLicensePlate: z.string().max(100),
        recognizedLicensePlateScore: z.union([z.number().gt(0).max(1), z.null()]).exactOptional(),
      }),
    )
    .output(GenericResponseSchema),
  postEventsEventIdAttributes: oc
    .route({
      method: 'POST',
      path: '/events/{event_id}/attributes',
      tags: ['Events'],
      summary: 'Set custom classification attributes',
      description:
        "**Access:** Admin role required.\n\nSets an event's custom classification attributes for all attribute-type models that apply to the event's object type.",
      successDescription: 'Successful Response',
    })
    .input(z.object({ event_id: z.string(), attributes: z.array(z.string()).exactOptional() }))
    .output(GenericResponseSchema),
  postEventsEventIdDescription: oc
    .route({
      method: 'POST',
      path: '/events/{event_id}/description',
      tags: ['Events'],
      summary: 'Set event description',
      description:
        "**Access:** Admin role required.\n\nSets an event's description.\n    Returns a success message or an error if the event is not found.",
      successDescription: 'Successful Response',
    })
    .input(z.object({ event_id: z.string(), description: z.union([z.string(), z.null()]) }))
    .output(GenericResponseSchema),
  putEventsEventIdDescriptionRegenerate: oc
    .route({
      method: 'PUT',
      path: '/events/{event_id}/description/regenerate',
      tags: ['Events'],
      summary: 'Regenerate event description',
      description:
        "**Access:** Admin role required.\n\nRegenerates an event's description.\n    Returns a success message or an error if the event is not found.",
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        event_id: z.string(),
        source: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                RegenerateDescriptionEnumSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .default('thumbnails')
              .nullable(),
          )
          .exactOptional(),
        force: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .default(false)
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(GenericResponseSchema),
  postDescriptionGenerate: oc
    .route({
      method: 'POST',
      path: '/description/generate',
      tags: ['Events'],
      summary: 'Generate description embedding',
      description:
        "**Access:** Admin role required.\n\nGenerates an embedding for an event's description.\n    Returns a success message or an error if the event is not found.",
      successDescription: 'Successful Response',
    })
    .input(EventsDescriptionBodySchema)
    .output(GenericResponseSchema),
  deleteEvents: oc
    .route({
      method: 'DELETE',
      path: '/events/',
      tags: ['Events'],
      summary: 'Delete events',
      description:
        '**Access:** Admin role required.\n\nDeletes a list of events from the database.\n    Returns a success message or an error if the events are not found.',
      successDescription: 'Successful Response',
    })
    .input(EventsDeleteBodySchema)
    .output(EventMultiDeleteResponseSchema),
  postEventsCameraNameLabelCreate: oc
    .route({
      method: 'POST',
      path: '/events/{camera_name}/{label}/create',
      tags: ['Events'],
      summary: 'Create manual event',
      description:
        "**Access:** Admin role required.\n\nCreates a manual event in the database.\n    Returns a success message or an error if the event is not found.\n    NOTES:\n    - Creating a manual event does not trigger an update to /events MQTT topic.\n    - If a duration is set to null, the event will need to be ended manually by calling /events/{event_id}/end.\n    - The review item is an alert unless the label is listed in the camera's review -> detections -> labels config.",
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        camera_name: z.string(),
        label: z.string(),
        sub_label: z.union([z.string(), z.null()]).exactOptional(),
        score: z.union([z.number(), z.null()]).default(0).exactOptional(),
        duration: z.union([z.int(), z.null()]).default(30).exactOptional(),
        include_recording: z.union([z.boolean(), z.null()]).default(true).exactOptional(),
        draw: z.union([z.any(), z.null()]).default({}).exactOptional(),
        pre_capture: z.union([z.int(), z.null()]).exactOptional(),
      }),
    )
    .output(EventCreateResponseSchema),
  putEventsEventIdEnd: oc
    .route({
      method: 'PUT',
      path: '/events/{event_id}/end',
      tags: ['Events'],
      summary: 'End manual event',
      description:
        '**Access:** Admin role required.\n\nEnds a manual event.\n    Returns a success message or an error if the event is not found.\n    NOTE: This should only be used for manual events.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({ event_id: z.string(), end_time: z.union([z.number(), z.null()]).exactOptional() }),
    )
    .output(GenericResponseSchema),
  postTriggerEmbedding: oc
    .route({
      method: 'POST',
      path: '/trigger/embedding',
      tags: ['Events'],
      summary: 'Create trigger embedding',
      description:
        '**Access:** Admin role required.\n\nCreates a trigger embedding for a specific trigger.\n    Returns a success message or an error if the trigger is not found.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        camera_name: z.string(),
        name: z.string(),
        type: TriggerTypeSchema,
        data: z.string(),
        threshold: z.number().min(0).max(1).default(0.5).exactOptional(),
      }),
    )
    .output(z.any()),
  putTriggerEmbeddingCameraNameName: oc
    .route({
      method: 'PUT',
      path: '/trigger/embedding/{camera_name}/{name}',
      tags: ['Events'],
      summary: 'Update trigger embedding',
      description:
        '**Access:** Admin role required.\n\nUpdates a trigger embedding for a specific trigger.\n    Returns a success message or an error if the trigger is not found.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        camera_name: z.string(),
        name: z.string(),
        type: TriggerTypeSchema,
        data: z.string(),
        threshold: z.number().min(0).max(1).default(0.5).exactOptional(),
      }),
    )
    .output(z.any()),
  deleteTriggerEmbeddingCameraNameName: oc
    .route({
      method: 'DELETE',
      path: '/trigger/embedding/{camera_name}/{name}',
      tags: ['Events'],
      summary: 'Delete trigger embedding',
      description:
        '**Access:** Admin role required.\n\nDeletes a trigger embedding for a specific trigger.\n    Returns a success message or an error if the trigger is not found.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ camera_name: z.string(), name: z.string() }))
    .output(z.any()),
  getTriggersStatusCameraName: oc
    .route({
      method: 'GET',
      path: '/triggers/status/{camera_name}',
      tags: ['Events'],
      summary: 'Get triggers status',
      description:
        '**Access:** Admin role required.\n\nGets the status of all triggers for a specific camera.\n    Returns a success message or an error if the camera is not found.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ camera_name: z.string() }))
    .output(z.any()),
  getCameraName: oc
    .route({
      method: 'GET',
      path: '/{camera_name}',
      tags: ['Media'],
      summary: 'Mjpeg Feed',
      description:
        "**Access:** Authenticated user with access to the referenced camera.\n\nAn MJPEG stream of the camera's latest processed frame, intended for debugging only. Every frame of every open stream is color converted, annotated, resized, and JPEG encoded in Frigate's main process, which adds load to the system and can slow down Frigate's processing. It is strictly not recommended to view this stream continuously, such as on a dashboard. For live viewing, use a go2rtc restream instead. The frame rate and resolution can be raised with the fps and height parameters, for example ?fps=10&height=1080, at the cost of additional load.",
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        camera_name: z.union([
          z.string(),
          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
        ]),
        fps: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(3)
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(360)
          .exactOptional(),
        bbox: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        timestamp: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        zones: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        mask: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        motion: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        regions: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(z.any()),
  getCameraNamePtzInfo: oc
    .route({
      method: 'GET',
      path: '/{camera_name}/ptz/info',
      tags: ['Media'],
      summary: 'Camera Ptz Info',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        camera_name: z.union([
          z.string(),
          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
        ]),
      }),
    )
    .output(z.any()),
  getCameraNameLatestExtension: oc
    .route({
      method: 'GET',
      path: '/{camera_name}/latest.{extension}',
      tags: ['Media'],
      summary: 'Latest Frame',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nReturns the latest frame from the specified camera in the requested format (jpg, png, webp). Falls back to preview frames if the camera is offline.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        camera_name: z.union([
          z.string(),
          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
        ]),
        extension: ExtensionSchema,
        bbox: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        timestamp: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        zones: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        mask: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        motion: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        paths: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        regions: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .default(70)
              .nullable(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        store: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(z.any()),
  getCameraNameRecordingsFrameTimeSnapshotFormat: oc
    .route({
      method: 'GET',
      path: '/{camera_name}/recordings/{frame_time}/snapshot.{format}',
      tags: ['Media'],
      summary: 'Get Snapshot From Recording',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        camera_name: z.union([
          z.string(),
          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
        ]),
        frame_time: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        format: z.enum(['png', 'jpg']),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.any()),
  postCameraNamePlusFrameTime: oc
    .route({
      method: 'POST',
      path: '/{camera_name}/plus/{frame_time}',
      tags: ['Media'],
      summary: 'Submit Recording Snapshot To Plus',
      description: '**Access:** Admin role required.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ camera_name: z.string(), frame_time: z.string() }))
    .output(z.any()),
  getCameraNameStartStartTsEndEndTsClipMp4: oc
    .route({
      method: 'GET',
      path: '/{camera_name}/start/{start_ts}/end/{end_ts}/clip.mp4',
      tags: ['Media'],
      summary: 'Recording Clip',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nFor iOS devices, use the master.m3u8 HLS link instead of clip.mp4. Safari does not reliably process progressive mp4 files.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        camera_name: z.union([
          z.string(),
          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
        ]),
        start_ts: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        end_ts: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    )
    .output(z.any()),
  getVodCameraNameStartStartTsEndEndTs: oc
    .route({
      method: 'GET',
      path: '/vod/{camera_name}/start/{start_ts}/end/{end_ts}',
      tags: ['Media'],
      summary: 'Vod Ts',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nReturns an HLS playlist for the specified timestamp-range on the specified camera. Append /master.m3u8 or /index.m3u8 for HLS playback.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        camera_name: z.union([
          z.string(),
          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
        ]),
        start_ts: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        end_ts: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        force_discontinuity: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.any()),
  getVodYearMonthDayHourCameraName: oc
    .route({
      method: 'GET',
      path: '/vod/{year_month}/{day}/{hour}/{camera_name}',
      tags: ['Media'],
      summary: 'Vod Hour No Timezone',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nReturns an HLS playlist for the specified date-time on the specified camera. Append /master.m3u8 or /index.m3u8 for HLS playback.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        year_month: z.string(),
        day: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        hour: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        camera_name: z.union([
          z.string(),
          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
        ]),
      }),
    )
    .output(z.any()),
  getVodYearMonthDayHourCameraNameTzName: oc
    .route({
      method: 'GET',
      path: '/vod/{year_month}/{day}/{hour}/{camera_name}/{tz_name}',
      tags: ['Media'],
      summary: 'Vod Hour',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nReturns an HLS playlist for the specified date-time (with timezone) on the specified camera. Append /master.m3u8 or /index.m3u8 for HLS playback.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        year_month: z.string(),
        day: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        hour: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        camera_name: z.union([
          z.string(),
          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
        ]),
        tz_name: z.string(),
      }),
    )
    .output(z.any()),
  getVodEventEventId: oc
    .route({
      method: 'GET',
      path: '/vod/event/{event_id}',
      tags: ['Media'],
      summary: 'Vod Event',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nReturns an HLS playlist for the specified object. Append /master.m3u8 or /index.m3u8 for HLS playback.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        event_id: z.string(),
        padding: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .meta({ description: 'Padding to apply to the vod.' })
          .exactOptional(),
      }),
    )
    .output(z.any()),
  getVodClipCameraNameStartStartTsEndEndTs: oc
    .route({
      method: 'GET',
      path: '/vod/clip/{camera_name}/start/{start_ts}/end/{end_ts}',
      tags: ['Media'],
      summary: 'Vod Clip',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nReturns an HLS playlist for a timestamp range with HLS discontinuity enabled. Append /master.m3u8 or /index.m3u8 for HLS playback.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        camera_name: z.union([
          z.string(),
          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
        ]),
        start_ts: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        end_ts: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    )
    .output(z.any()),
  getVodCameraNameStreamStartStartTsEndEndTs: oc
    .route({
      method: 'GET',
      path: '/vod/{camera_name}/{stream}/start/{start_ts}/end/{end_ts}',
      tags: ['Media'],
      summary: 'Vod Ts Stream',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nReturns an HLS playlist pinned to one stream type (main or sub) for the specified timestamp-range on the specified camera. Append /master.m3u8 or /index.m3u8 for HLS playback.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        camera_name: z.union([
          z.string(),
          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
        ]),
        stream: VodStreamPreferenceSchema,
        start_ts: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        end_ts: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        force_discontinuity: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.any()),
  getEventsEventIdSnapshotJpg: oc
    .route({
      method: 'GET',
      path: '/events/{event_id}/snapshot.jpg',
      tags: ['Media'],
      summary: 'Event Snapshot',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nReturns a snapshot image for the specified object id.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        event_id: z.string(),
        download: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .default(false)
              .nullable(),
          )
          .exactOptional(),
        timestamp: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        bbox: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        crop: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(z.any()),
  getEventsEventIdThumbnailExtension: oc
    .route({
      method: 'GET',
      path: '/events/{event_id}/thumbnail.{extension}',
      tags: ['Media'],
      summary: 'Event Thumbnail',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        event_id: z.string(),
        extension: ExtensionSchema,
        max_cache_age: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(2592000)
          .meta({ description: 'Max cache age in seconds. Default 30 days in seconds.' })
          .exactOptional(),
        format: z.enum(['ios', 'android']).default('ios').exactOptional(),
      }),
    )
    .output(z.any()),
  getCameraNameGridJpg: oc
    .route({
      method: 'GET',
      path: '/{camera_name}/grid.jpg',
      tags: ['Media'],
      summary: 'Grid Snapshot',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        camera_name: z.union([
          z.string(),
          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
        ]),
        color: z.string().default('green').exactOptional(),
        font_scale: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0.5)
          .exactOptional(),
      }),
    )
    .output(z.any()),
  deleteCameraNameRegionGrid: oc
    .route({
      method: 'DELETE',
      path: '/{camera_name}/region_grid',
      tags: ['Media'],
      summary: 'Clear Region Grid',
      description: '**Access:** Admin role required.\n\nClear the region grid for a camera.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ camera_name: z.string() }))
    .output(z.any()),
  getEventsEventIdSnapshotCleanWebp: oc
    .route({
      method: 'GET',
      path: '/events/{event_id}/snapshot-clean.webp',
      tags: ['Media'],
      summary: 'Event Snapshot Clean',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({ event_id: z.string(), download: z.stringbool().default(false).exactOptional() }),
    )
    .output(z.any()),
  getEventsEventIdClipMp4: oc
    .route({
      method: 'GET',
      path: '/events/{event_id}/clip.mp4',
      tags: ['Media'],
      summary: 'Event Clip',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        event_id: z.string(),
        padding: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .meta({ description: 'Padding to apply to clip.' })
          .exactOptional(),
      }),
    )
    .output(z.any()),
  getReviewReviewIdClipMp4: oc
    .route({
      method: 'GET',
      path: '/review/{review_id}/clip.mp4',
      tags: ['Media'],
      summary: 'Review Clip',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        review_id: z.string(),
        padding: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .meta({ description: 'Padding to apply to clip.' })
          .exactOptional(),
      }),
    )
    .output(z.any()),
  getEventsEventIdPreviewGif: oc
    .route({
      method: 'GET',
      path: '/events/{event_id}/preview.gif',
      tags: ['Media'],
      summary: 'Event Preview',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ event_id: z.string() }))
    .output(z.any()),
  getCameraNameStartStartTsEndEndTsPreviewGif: oc
    .route({
      method: 'GET',
      path: '/{camera_name}/start/{start_ts}/end/{end_ts}/preview.gif',
      tags: ['Media'],
      summary: 'Preview Gif',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        camera_name: z.union([
          z.string(),
          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
        ]),
        start_ts: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        end_ts: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        max_cache_age: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(2592000)
          .meta({ description: 'Max cache age in seconds. Default 30 days in seconds.' })
          .exactOptional(),
      }),
    )
    .output(z.any()),
  getCameraNameStartStartTsEndEndTsPreviewMp4: oc
    .route({
      method: 'GET',
      path: '/{camera_name}/start/{start_ts}/end/{end_ts}/preview.mp4',
      tags: ['Media'],
      summary: 'Preview Mp4',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        camera_name: z.union([
          z.string(),
          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
        ]),
        start_ts: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        end_ts: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        max_cache_age: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(604800)
          .meta({ description: 'Max cache age in seconds. Default 7 days in seconds.' })
          .exactOptional(),
      }),
    )
    .output(z.any()),
  getReviewEventIdPreview: oc
    .route({
      method: 'GET',
      path: '/review/{event_id}/preview',
      tags: ['Media'],
      summary: 'Review Preview',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        event_id: z.string(),
        format: z.enum(['gif', 'mp4']).default('gif').exactOptional(),
      }),
    )
    .output(z.any()),
  getPreviewFileNameThumbnailWebp: oc
    .route({
      method: 'GET',
      path: '/preview/{file_name}/thumbnail.webp',
      tags: ['Media'],
      summary: 'Preview Thumbnail',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nGet a thumbnail from the cached preview frames.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ file_name: z.string() }))
    .output(z.any()),
  getPreviewFileNameThumbnailJpg: oc
    .route({
      method: 'GET',
      path: '/preview/{file_name}/thumbnail.jpg',
      tags: ['Media'],
      summary: 'Preview Thumbnail',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nGet a thumbnail from the cached preview frames.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ file_name: z.string() }))
    .output(z.any()),
  getCameraNameLabelThumbnailJpg: oc
    .route({
      method: 'GET',
      path: '/{camera_name}/{label}/thumbnail.jpg',
      tags: ['Media'],
      summary: 'Label Thumbnail',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        camera_name: z.union([
          z.string(),
          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
        ]),
        label: z.string(),
      }),
    )
    .output(z.any()),
  getCameraNameLabelBestJpg: oc
    .route({
      method: 'GET',
      path: '/{camera_name}/{label}/best.jpg',
      tags: ['Media'],
      summary: 'Label Thumbnail',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        camera_name: z.union([
          z.string(),
          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
        ]),
        label: z.string(),
      }),
    )
    .output(z.any()),
  getCameraNameLabelClipMp4: oc
    .route({
      method: 'GET',
      path: '/{camera_name}/{label}/clip.mp4',
      tags: ['Media'],
      summary: 'Label Clip',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        camera_name: z.union([
          z.string(),
          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
        ]),
        label: z.string(),
      }),
    )
    .output(z.any()),
  getCameraNameLabelSnapshotJpg: oc
    .route({
      method: 'GET',
      path: '/{camera_name}/{label}/snapshot.jpg',
      tags: ['Media'],
      summary: 'Label Snapshot',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nReturns the snapshot image from the latest event for the given camera and label combo',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        camera_name: z.union([
          z.string(),
          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
        ]),
        label: z.string(),
      }),
    )
    .output(z.any()),
  postCameraNameSearchMotion: oc
    .route({
      method: 'POST',
      path: '/{camera_name}/search/motion',
      tags: ['Motion Search'],
      summary: 'Start motion search job',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nStarts an asynchronous search for significant motion changes within\n    a user-defined Region of Interest (ROI) over a specified time range. Returns a job_id\n    that can be used to poll for results.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        camera_name: z.union([
          z.string(),
          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
        ]),
        start_time: z.number().meta({ description: 'Start timestamp for the search range' }),
        end_time: z.number().meta({ description: 'End timestamp for the search range' }),
        polygon_points: z
          .array(z.array(z.number()))
          .meta({
            description: 'List of [x, y] normalized coordinates (0-1) defining the ROI polygon',
          }),
        threshold: z
          .int()
          .min(1)
          .max(255)
          .default(30)
          .meta({ description: 'Pixel difference threshold (1-255)' })
          .exactOptional(),
        min_area: z
          .number()
          .min(0.1)
          .max(100)
          .default(5)
          .meta({ description: 'Minimum change area as a percentage of the ROI' })
          .exactOptional(),
        parallel: z
          .boolean()
          .default(false)
          .meta({ description: 'Enable parallel scanning across segments' })
          .exactOptional(),
        max_results: z
          .int()
          .min(1)
          .max(200)
          .default(25)
          .meta({ description: 'Maximum number of search results to return' })
          .exactOptional(),
      }),
    )
    .output(MotionSearchStartResponseSchema),
  getCameraNameSearchMotionJobId: oc
    .route({
      method: 'GET',
      path: '/{camera_name}/search/motion/{job_id}',
      tags: ['Motion Search'],
      summary: 'Get motion search job status',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nReturns the status and results (if complete) of a motion search job.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        camera_name: z.union([
          z.string(),
          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
        ]),
        job_id: z.string(),
      }),
    )
    .output(MotionSearchStatusResponseSchema),
  postCameraNameSearchMotionJobIdCancel: oc
    .route({
      method: 'POST',
      path: '/{camera_name}/search/motion/{job_id}/cancel',
      tags: ['Motion Search'],
      summary: 'Cancel motion search job',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nCancels an active motion search job if it is still processing.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        camera_name: z.union([
          z.string(),
          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
        ]),
        job_id: z.string(),
      }),
    )
    .output(z.any()),
  getRecordingsStorage: oc
    .route({
      method: 'GET',
      path: '/recordings/storage',
      tags: ['Recordings'],
      summary: 'Get Recordings Storage Usage',
      description: '**Access:** Admin role required.',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  getRecordingsSummary: oc
    .route({
      method: 'GET',
      path: '/recordings/summary',
      tags: ['Recordings'],
      summary: 'All Recordings Summary',
      description:
        '**Access:** Any authenticated user.\n\nReturns true/false by day indicating if recordings exist',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        timezone: z.string().default('UTC').exactOptional(),
        cameras: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default('all')
          .exactOptional(),
      }),
    )
    .output(z.any()),
  getCameraNameRecordingsSummary: oc
    .route({
      method: 'GET',
      path: '/{camera_name}/recordings/summary',
      tags: ['Recordings'],
      summary: 'Recordings Summary',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nReturns hourly summary for recordings of given camera',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        camera_name: z.union([
          z.string(),
          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
        ]),
        timezone: z.string().default('UTC').exactOptional(),
      }),
    )
    .output(z.any()),
  getCameraNameRecordingsCoverage: oc
    .route({
      method: 'GET',
      path: '/{camera_name}/recordings/coverage',
      tags: ['Recordings'],
      summary: 'Recordings Coverage',
      description:
        "**Access:** Authenticated user with access to the referenced camera.\n\nReturns merged recording coverage spans plus codec compatibility.\n\ncodecs_compatible is false only when more than one known video codec\nappears across the range's rows, the case where the merged vod route\ndegrades to a single-stream manifest.",
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        camera_name: z.union([
          z.string(),
          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
        ]),
        after: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        before: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        timelines: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.any()),
  getCameraNameRecordings: oc
    .route({
      method: 'GET',
      path: '/{camera_name}/recordings',
      tags: ['Recordings'],
      summary: 'Recordings',
      description:
        "**Access:** Authenticated user with access to the referenced camera.\n\nReturn specific camera recordings between the given 'after'/'end' times. If not provided the last hour will be used",
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        camera_name: z.union([
          z.string(),
          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
        ]),
        after: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        before: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(z.any()),
  getRecordingsUnavailable: oc
    .route({
      method: 'GET',
      path: '/recordings/unavailable',
      tags: ['Recordings'],
      summary: 'No Recordings',
      description: '**Access:** Any authenticated user.\n\nGet time ranges with no recordings.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        cameras: z.string().default('all').exactOptional(),
        before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        scale: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(30)
          .exactOptional(),
      }),
    )
    .output(z.array(z.any())),
  deleteRecordingsStartStartEndEnd: oc
    .route({
      method: 'DELETE',
      path: '/recordings/start/{start}/end/{end}',
      tags: ['Recordings'],
      summary: 'Delete recordings',
      description:
        '**Access:** Admin role required.\n\nDeletes recordings within the specified time range.\n    Recordings can be filtered by cameras and kept based on motion, objects, or audio attributes.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Start timestamp (unix)' }),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'End timestamp (unix)' }),
        keep: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        cameras: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default('all')
          .exactOptional(),
      }),
    )
    .output(GenericResponseSchema),
  postDebugReplayStart: oc
    .route({
      method: 'POST',
      path: '/debug_replay/start',
      tags: ['App'],
      summary: 'Start debug replay',
      description:
        "**Access:** Admin role required.\n\nStart a debug replay session from camera recordings. Returns immediately while clip generation runs as a background job; subscribe to the 'debug_replay' job_state WS topic to track progress.",
      successStatus: 202,
      successDescription: 'Successful Response',
    })
    .input(DebugReplayStartBodySchema)
    .output(DebugReplayStartResponseSchema),
  postDebugReplayStartFromExport: oc
    .route({
      method: 'POST',
      path: '/debug_replay/start_from_export',
      tags: ['App'],
      summary: 'Start debug replay from an export',
      description:
        "**Access:** Admin role required.\n\nStart a debug replay session covering an existing export's time range. The end time is derived from the export's video duration.",
      successStatus: 202,
      successDescription: 'Successful Response',
    })
    .input(DebugReplayStartFromExportBodySchema)
    .output(DebugReplayStartResponseSchema),
  getDebugReplayStatus: oc
    .route({
      method: 'GET',
      path: '/debug_replay/status',
      tags: ['App'],
      summary: 'Get debug replay status',
      description:
        '**Access:** Admin role required.\n\nGet the status of the current debug replay session.',
      successDescription: 'Successful Response',
    })
    .output(DebugReplayStatusResponseSchema),
  postDebugReplayStop: oc
    .route({
      method: 'POST',
      path: '/debug_replay/stop',
      tags: ['App'],
      summary: 'Stop debug replay',
      description:
        '**Access:** Admin role required.\n\nStop the active debug replay session and clean up all artifacts.',
      successDescription: 'Successful Response',
    })
    .output(DebugReplayStopResponseSchema),
}
