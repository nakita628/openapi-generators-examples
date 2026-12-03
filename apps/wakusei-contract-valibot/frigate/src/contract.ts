import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
    .output(v.any()),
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
    .output(v.any()),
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
    .output(v.any()),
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
    .output(v.any()),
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
    .output(v.any()),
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
    .output(v.any()),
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
    .output(v.any()),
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
    .output(v.any()),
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
    .input(v.object({ username: v.string() }))
    .output(v.any()),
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
      v.object({
        username: v.string(),
        password: v.string(),
        old_password: v.optional(v.union([v.string(), v.null()])),
      }),
    )
    .output(v.any()),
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
    .input(v.object({ username: v.string(), role: v.string() }))
    .output(v.any()),
  getGo2rtcStreams: oc
    .route({
      method: 'GET',
      path: '/go2rtc/streams',
      tags: ['Camera'],
      summary: 'Go2Rtc Streams',
      description: '**Access:** Any authenticated user.',
      successDescription: 'Successful Response',
    })
    .output(v.any()),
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
      v.object({
        stream_name: v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
      }),
    )
    .output(v.any()),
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
    .input(v.object({ stream_name: v.string(), src: v.optional(v.optional(v.string(), '')) }))
    .output(v.any()),
  deleteGo2rtcStreamsStreamName: oc
    .route({
      method: 'DELETE',
      path: '/go2rtc/streams/{stream_name}',
      tags: ['Camera'],
      summary: 'Go2Rtc Delete Stream',
      description: '**Access:** Admin role required.\n\nDelete a go2rtc stream.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ stream_name: v.string() }))
    .output(v.any()),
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
    .input(v.object({ stream_name: v.string() }))
    .output(v.any()),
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
      v.object({
        paths: v.optional(v.optional(v.string(), '')),
        detailed: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(v.any()),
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
    .input(v.object({ camera: v.optional(v.optional(v.string(), '')) }))
    .output(v.any()),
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
      v.object({
        url: v.optional(v.optional(v.string(), '')),
        timeout: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
      }),
    )
    .output(v.any()),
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
      v.object({
        host: v.optional(v.optional(v.string(), '')),
        username: v.optional(v.optional(v.string(), '')),
        password: v.optional(v.optional(v.string(), '')),
      }),
    )
    .output(v.any()),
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
      v.object({
        host: v.optional(v.string()),
        port: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '80',
            ),
            v.metadata({ default: 80 }),
          ),
        ),
        username: v.optional(v.optional(v.string(), '')),
        password: v.optional(v.optional(v.string(), '')),
        test: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        auth_type: v.optional(v.optional(v.string(), 'basic')),
      }),
    )
    .output(v.any()),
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
      v.object({
        camera_name: v.string(),
        delete_exports: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(v.any()),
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
      v.object({
        camera_name: v.string(),
        feature: v.string(),
        sub_command: v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
        value: v.pipe(v.string(), v.description('The value to set for the feature')),
      }),
    )
    .output(v.any()),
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
      v.object({
        camera_name: v.string(),
        feature: v.string(),
        sub_command: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        value: v.pipe(v.string(), v.description('The value to set for the feature')),
      }),
    )
    .output(v.any()),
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
    .output(v.any()),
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
    .output(v.any()),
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
    .output(v.any()),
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
    .output(v.any()),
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
    .output(v.any()),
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
    .output(v.any()),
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
    .input(v.any())
    .output(v.any()),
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
    .input(v.object({ name: v.string() }))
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
    .input(v.object({ name: v.string() }))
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
    .input(v.object({ name: v.string() }))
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
    .input(v.object({ name: v.string() }))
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
      v.object({
        name: v.string(),
        ids: v.pipe(
          v.array(v.string()),
          v.description('List of image filenames to delete from the face folder'),
        ),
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
      v.object({
        old_name: v.string(),
        new_name: v.pipe(v.string(), v.description('New name for the face')),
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
    .input(v.object({ event_id: v.string() }))
    .output(v.any()),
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
    .input(v.object({ name: v.string() }))
    .output(v.any()),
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
      v.object({
        object_type: v.optional(v.string()),
        group_by_model: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(v.any()),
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
    .input(v.object({ name: v.string() }))
    .output(v.any()),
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
    .input(v.object({ name: v.string() }))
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
    .input(v.object({ name: v.string(), category: v.string() }))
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
    .input(v.object({ name: v.string(), category: v.string() }))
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
    .input(v.object({ name: v.string(), old_category: v.string() }))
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
    .input(v.object({ name: v.string() }))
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
    .input(v.object({ name: v.string(), category: v.string() }))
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
    .input(v.object({ name: v.string() }))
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
    .input(v.object({ name: v.string() }))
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
      v.object({
        cameras: v.optional(v.optional(v.string(), 'all')),
        labels: v.optional(v.optional(v.string(), 'all')),
        zones: v.optional(v.optional(v.string(), 'all')),
        reviewed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        severity: v.optional(SeverityEnumSchema),
        before: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        sort: v.optional(v.string()),
      }),
    )
    .output(v.array(ReviewSegmentResponseSchema)),
  getReviewIds: oc
    .route({
      method: 'GET',
      path: '/review_ids',
      tags: ['Review'],
      summary: 'Review Ids',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ ids: v.string() }))
    .output(v.array(ReviewSegmentResponseSchema)),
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
      v.object({
        cameras: v.optional(v.optional(v.string(), 'all')),
        labels: v.optional(v.optional(v.string(), 'all')),
        zones: v.optional(v.optional(v.string(), 'all')),
        timezone: v.optional(v.optional(v.string(), 'UTC')),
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
      v.object({
        cameras: v.optional(v.optional(v.string(), 'all')),
        before: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        scale: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '30',
            ),
            v.metadata({ default: 30 }),
          ),
        ),
      }),
    )
    .output(v.array(ReviewActivityMotionResponseSchema)),
  getReviewEventEventId: oc
    .route({
      method: 'GET',
      path: '/review/event/{event_id}',
      tags: ['Review'],
      summary: 'Get Review From Event',
      description: '**Access:** Any authenticated user.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ event_id: v.string() }))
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
    .input(v.object({ review_id: v.string() }))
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
    .input(v.object({ review_id: v.string() }))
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
    .input(v.object({ review_id: v.string() }))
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
      v.object({
        start_ts: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        end_ts: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    )
    .output(v.any()),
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
    .output(v.any()),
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
    .output(v.any()),
  getStatsHistory: oc
    .route({
      method: 'GET',
      path: '/stats/history',
      tags: ['App'],
      summary: 'Stats History',
      description: '**Access:** Admin role required.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ keys: v.optional(v.string()) }))
    .output(v.any()),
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
    .output(v.any()),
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
    .output(v.any()),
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
    .output(v.any()),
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
    .output(v.any()),
  getConfig: oc
    .route({
      method: 'GET',
      path: '/config',
      tags: ['App'],
      summary: 'Config',
      description: '**Access:** Any authenticated user.',
      successDescription: 'Successful Response',
    })
    .output(v.any()),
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
    .output(v.any()),
  getProfileActive: oc
    .route({
      method: 'GET',
      path: '/profile/active',
      tags: ['App'],
      summary: 'Get Active Profile',
      description: '**Access:** Admin role required.\n\nGet the currently active profile.',
      successDescription: 'Successful Response',
    })
    .output(v.any()),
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
    .output(v.any()),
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
    .output(v.any()),
  getConfigRaw: oc
    .route({
      method: 'GET',
      path: '/config/raw',
      tags: ['App'],
      summary: 'Config Raw',
      description: '**Access:** Admin role required.',
      successDescription: 'Successful Response',
    })
    .output(v.any()),
  postConfigSave: oc
    .route({
      method: 'POST',
      path: '/config/save',
      tags: ['App'],
      summary: 'Config Save',
      description: '**Access:** Admin role required.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ save_option: v.string() }))
    .output(v.any()),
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
    .output(v.any()),
  getVainfo: oc
    .route({
      method: 'GET',
      path: '/vainfo',
      tags: ['App'],
      summary: 'Vainfo',
      description: '**Access:** Any authenticated user.',
      successDescription: 'Successful Response',
    })
    .output(v.any()),
  getNvinfo: oc
    .route({
      method: 'GET',
      path: '/nvinfo',
      tags: ['App'],
      summary: 'Nvinfo',
      description: '**Access:** Any authenticated user.',
      successDescription: 'Successful Response',
    })
    .output(v.any()),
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
      v.object({
        service: v.picklist(['frigate', 'nginx', 'go2rtc']),
        download: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        stream: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            'false',
          ),
        ),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.null(),
                    ),
                  ]),
                ),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
      }),
    )
    .output(v.any()),
  postRestart: oc
    .route({
      method: 'POST',
      path: '/restart',
      tags: ['App'],
      summary: 'Restart',
      description: '**Access:** Admin role required.',
      successDescription: 'Successful Response',
    })
    .output(v.any()),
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
    .output(v.any()),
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
    .output(v.any()),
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
    .input(v.object({ job_id: v.string() }))
    .output(v.any()),
  getLabels: oc
    .route({
      method: 'GET',
      path: '/labels',
      tags: ['App'],
      summary: 'Get Labels',
      description: '**Access:** Any authenticated user.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ camera: v.optional(v.optional(v.string(), '')) }))
    .output(v.any()),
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
      v.object({
        split_joined: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
      }),
    )
    .output(v.any()),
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
      v.object({
        object_type: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      }),
    )
    .output(v.any()),
  getAudioLabels: oc
    .route({
      method: 'GET',
      path: '/audio_labels',
      tags: ['App'],
      summary: 'Get Audio Labels',
      description: '**Access:** Admin role required.',
      successDescription: 'Successful Response',
    })
    .output(v.any()),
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
      v.object({
        filterByCurrentModelDetector: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(v.any()),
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
    .output(v.any()),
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
      v.object({
        split_joined: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
      }),
    )
    .output(v.any()),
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
      v.object({
        camera: v.optional(v.optional(v.string(), 'all')),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        source_id: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      }),
    )
    .output(v.any()),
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
      v.object({
        cameras: v.optional(
          v.optional(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            'all',
          ),
        ),
        labels: v.optional(
          v.optional(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            'all',
          ),
        ),
        after: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.null(),
                    ),
                  ]),
                ),
              ),
              '200',
            ),
            v.metadata({ default: 200 }),
          ),
        ),
        timezone: v.optional(
          v.optional(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            'UTC',
          ),
        ),
      }),
    )
    .output(v.any()),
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
      v.object({
        camera_name: v.string(),
        start_ts: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        end_ts: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    )
    .output(v.array(PreviewModelSchema)),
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
      v.object({
        year_month: v.string(),
        day: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        hour: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        camera_name: v.string(),
        tz_name: v.string(),
      }),
    )
    .output(v.array(PreviewModelSchema)),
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
      v.object({
        camera_name: v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
        start_ts: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        end_ts: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    )
    .output(v.array(v.string())),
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
    .output(v.any()),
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
    .input(v.any())
    .output(v.any()),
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
      v.object({
        export_case_id: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        cameras: v.optional(
          v.optional(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            'all',
          ),
        ),
        start_date: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
      }),
    )
    .output(v.array(ExportModelSchema)),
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
    .output(v.array(ExportCaseModelSchema)),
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
    .input(v.object({ case_id: v.string() }))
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
      v.object({
        case_id: v.string(),
        delete_exports: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        case_id: v.string(),
        name: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(100)), v.null()]),
            v.description('Updated friendly name of the export case'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Updated description of the export case'),
          ),
        ),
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
    .input(v.object({ case_id: v.string() }))
    .output(v.any()),
  getJobsExport: oc
    .route({
      method: 'GET',
      path: '/jobs/export',
      tags: ['Export'],
      summary: 'Get active export jobs',
      description: '**Access:** Any authenticated user.\n\nGets queued and running export jobs.',
      successDescription: 'Successful Response',
    })
    .output(v.array(ExportJobModelSchema)),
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
    .input(v.object({ export_id: v.string() }))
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
      v.object({
        camera_name: v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
        start_time: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        end_time: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        source: v.optional(PlaybackSourceEnumSchema),
        name: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(256)), v.null()])),
        image_path: v.optional(v.string()),
        export_case_id: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(30)), v.null()]),
            v.description('ID of the export case to assign this export to'),
          ),
        ),
        chapters: v.optional(
          v.pipe(
            v.union([ChaptersEnumSchema, v.null()]),
            v.description(
              "Optional chapter metadata to embed in the export. When omitted, the camera's configured export chapter mode is used.",
            ),
          ),
        ),
        stream: v.optional(ExportStreamEnumSchema),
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
    .input(v.object({ event_id: v.string(), name: v.pipe(v.string(), v.maxCodePoints(256)) }))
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
      v.object({
        camera_name: v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
        start_time: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        end_time: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        source: v.optional(PlaybackSourceEnumSchema),
        name: v.optional(v.pipe(v.string(), v.maxCodePoints(256))),
        image_path: v.optional(v.string()),
        export_case_id: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(30)), v.null()]),
            v.description('ID of the export case to assign this export to'),
          ),
        ),
        ffmpeg_input_args: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Custom FFmpeg input arguments. If not provided, defaults to timelapse input args.',
            ),
          ),
        ),
        ffmpeg_output_args: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Custom FFmpeg output arguments. If not provided, defaults to timelapse output args.',
            ),
          ),
        ),
        cpu_fallback: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If true, retry export without hardware acceleration if the initial export fails.',
            ),
          ),
        ),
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
    .input(v.object({ export_id: v.string() }))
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
    .input(
      v.object({
        refresh: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(v.array(DetectionHardwareSchema)),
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
      v.object({
        detector: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        codecs: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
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
    .input(
      v.object({
        include_hidden: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(v.any()),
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
    .output(v.any()),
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
    .output(v.any()),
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
    .output(v.any()),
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
    .input(v.object({ notice_id: v.string() }))
    .output(v.any()),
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
    .input(v.object({ notice_id: v.string() }))
    .output(v.any()),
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
    .input(v.object({ notice_id: v.string() }))
    .output(v.any()),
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
      v.object({
        camera: v.optional(
          v.optional(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            'all',
          ),
        ),
        cameras: v.optional(
          v.optional(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            'all',
          ),
        ),
        label: v.optional(
          v.optional(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            'all',
          ),
        ),
        labels: v.optional(
          v.optional(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            'all',
          ),
        ),
        sub_label: v.optional(
          v.optional(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            'all',
          ),
        ),
        sub_labels: v.optional(
          v.optional(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            'all',
          ),
        ),
        attributes: v.optional(
          v.optional(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            'all',
          ),
        ),
        zone: v.optional(
          v.optional(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            'all',
          ),
        ),
        zones: v.optional(
          v.optional(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            'all',
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.null(),
                    ),
                  ]),
                ),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.null(),
                    ),
                  ]),
                ),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        time_range: v.optional(
          v.optional(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            '00:00,24:00',
          ),
        ),
        has_clip: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        has_snapshot: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        in_progress: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        include_thumbnails: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.null(),
                    ),
                  ]),
                ),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        min_score: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        max_score: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        min_speed: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        max_speed: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        recognized_license_plate: v.optional(
          v.optional(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            'all',
          ),
        ),
        is_submitted: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        min_length: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        max_length: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        event_id: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        sort: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        timezone: v.optional(
          v.optional(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            'UTC',
          ),
        ),
      }),
    )
    .output(v.array(EventResponseSchema)),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
      }),
    )
    .output(v.array(EventResponseSchema)),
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
    .input(v.object({ ids: v.string() }))
    .output(v.array(EventResponseSchema)),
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
      v.object({
        query: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        event_id: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        search_type: v.optional(
          v.optional(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            'thumbnail',
          ),
        ),
        include_thumbnails: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.null(),
                    ),
                  ]),
                ),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.null(),
                    ),
                  ]),
                ),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.null(),
                    ),
                  ]),
                ),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        cameras: v.optional(
          v.optional(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            'all',
          ),
        ),
        labels: v.optional(
          v.optional(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            'all',
          ),
        ),
        sub_labels: v.optional(
          v.optional(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            'all',
          ),
        ),
        attributes: v.optional(
          v.optional(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            'all',
          ),
        ),
        zones: v.optional(
          v.optional(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            'all',
          ),
        ),
        after: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        time_range: v.optional(
          v.optional(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            '00:00,24:00',
          ),
        ),
        has_clip: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        has_snapshot: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        is_submitted: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        timezone: v.optional(
          v.optional(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            'UTC',
          ),
        ),
        min_score: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        max_score: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        min_speed: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        max_speed: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        recognized_license_plate: v.optional(
          v.optional(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            'all',
          ),
        ),
        sort: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      }),
    )
    .output(v.any()),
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
      v.object({
        timezone: v.optional(
          v.optional(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            'UTC',
          ),
        ),
        has_clip: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        has_snapshot: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
      }),
    )
    .output(v.any()),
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
    .input(v.object({ event_id: v.string() }))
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
    .input(v.object({ event_id: v.string() }))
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
      v.object({
        event_id: v.string(),
        include_annotation: v.optional(v.optional(v.pipe(v.number(), v.integer()), 1)),
      }),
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
    .input(v.object({ event_id: v.string() }))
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
      v.object({
        event_id: v.string(),
        subLabel: v.pipe(v.string(), v.maxCodePoints(100)),
        subLabelScore: v.optional(
          v.union([v.pipe(v.number(), v.gtValue(0), v.maxValue(1)), v.null()]),
        ),
        camera: v.optional(v.union([v.string(), v.null()])),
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
      v.object({
        event_id: v.string(),
        recognizedLicensePlate: v.pipe(v.string(), v.maxCodePoints(100)),
        recognizedLicensePlateScore: v.optional(
          v.union([v.pipe(v.number(), v.gtValue(0), v.maxValue(1)), v.null()]),
        ),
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
    .input(v.object({ event_id: v.string(), attributes: v.optional(v.array(v.string())) }))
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
    .input(v.object({ event_id: v.string(), description: v.union([v.string(), v.null()]) }))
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
      v.object({
        event_id: v.string(),
        source: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  RegenerateDescriptionEnumSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            'thumbnails',
          ),
        ),
        force: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            'false',
          ),
        ),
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
      v.object({
        camera_name: v.string(),
        label: v.string(),
        sub_label: v.optional(v.union([v.string(), v.null()])),
        score: v.optional(v.optional(v.union([v.number(), v.null()]), 0)),
        duration: v.optional(v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()]), 30)),
        include_recording: v.optional(v.optional(v.union([v.boolean(), v.null()]), true)),
        draw: v.optional(v.optional(v.union([v.any(), v.null()]), {})),
        pre_capture: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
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
      v.object({ event_id: v.string(), end_time: v.optional(v.union([v.number(), v.null()])) }),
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
      v.object({
        camera_name: v.string(),
        name: v.string(),
        type: TriggerTypeSchema,
        data: v.string(),
        threshold: v.optional(v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 0.5)),
      }),
    )
    .output(v.any()),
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
      v.object({
        camera_name: v.string(),
        name: v.string(),
        type: TriggerTypeSchema,
        data: v.string(),
        threshold: v.optional(v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 0.5)),
      }),
    )
    .output(v.any()),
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
    .input(v.object({ camera_name: v.string(), name: v.string() }))
    .output(v.any()),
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
    .input(v.object({ camera_name: v.string() }))
    .output(v.any()),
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
      v.object({
        camera_name: v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
        fps: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '3',
            ),
            v.metadata({ default: 3 }),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '360',
            ),
            v.metadata({ default: 360 }),
          ),
        ),
        bbox: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        timestamp: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        zones: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        mask: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        motion: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        regions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
      }),
    )
    .output(v.any()),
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
      v.object({
        camera_name: v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
      }),
    )
    .output(v.any()),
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
      v.object({
        camera_name: v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
        extension: ExtensionSchema,
        bbox: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        timestamp: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        zones: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        mask: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        motion: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        paths: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        regions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        quality: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.null(),
                    ),
                  ]),
                ),
              ),
              '70',
            ),
            v.metadata({ default: 70 }),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        store: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
      }),
    )
    .output(v.any()),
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
      v.object({
        camera_name: v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
        frame_time: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        format: v.picklist(['png', 'jpg']),
        height: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.any()),
  postCameraNamePlusFrameTime: oc
    .route({
      method: 'POST',
      path: '/{camera_name}/plus/{frame_time}',
      tags: ['Media'],
      summary: 'Submit Recording Snapshot To Plus',
      description: '**Access:** Admin role required.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ camera_name: v.string(), frame_time: v.string() }))
    .output(v.any()),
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
      v.object({
        camera_name: v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
        start_ts: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        end_ts: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    )
    .output(v.any()),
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
      v.object({
        camera_name: v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
        start_ts: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        end_ts: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        force_discontinuity: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(v.any()),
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
      v.object({
        year_month: v.string(),
        day: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        hour: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        camera_name: v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
      }),
    )
    .output(v.any()),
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
      v.object({
        year_month: v.string(),
        day: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        hour: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        camera_name: v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
        tz_name: v.string(),
      }),
    )
    .output(v.any()),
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
      v.object({
        event_id: v.string(),
        padding: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.description('Padding to apply to the vod.'),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(v.any()),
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
      v.object({
        camera_name: v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
        start_ts: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        end_ts: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    )
    .output(v.any()),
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
      v.object({
        camera_name: v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
        stream: VodStreamPreferenceSchema,
        start_ts: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        end_ts: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        force_discontinuity: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(v.any()),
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
      v.object({
        event_id: v.string(),
        download: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            'false',
          ),
        ),
        timestamp: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        bbox: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        crop: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        quality: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
      }),
    )
    .output(v.any()),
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
      v.object({
        event_id: v.string(),
        extension: ExtensionSchema,
        max_cache_age: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '2592000',
            ),
            v.description('Max cache age in seconds. Default 30 days in seconds.'),
            v.metadata({ default: 2592000 }),
          ),
        ),
        format: v.optional(v.optional(v.picklist(['ios', 'android']), 'ios')),
      }),
    )
    .output(v.any()),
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
      v.object({
        camera_name: v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
        color: v.optional(v.optional(v.string(), 'green')),
        font_scale: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '0.5',
            ),
            v.metadata({ default: 0.5 }),
          ),
        ),
      }),
    )
    .output(v.any()),
  deleteCameraNameRegionGrid: oc
    .route({
      method: 'DELETE',
      path: '/{camera_name}/region_grid',
      tags: ['Media'],
      summary: 'Clear Region Grid',
      description: '**Access:** Admin role required.\n\nClear the region grid for a camera.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ camera_name: v.string() }))
    .output(v.any()),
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
      v.object({
        event_id: v.string(),
        download: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(v.any()),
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
      v.object({
        event_id: v.string(),
        padding: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.description('Padding to apply to clip.'),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(v.any()),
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
      v.object({
        review_id: v.string(),
        padding: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.description('Padding to apply to clip.'),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(v.any()),
  getEventsEventIdPreviewGif: oc
    .route({
      method: 'GET',
      path: '/events/{event_id}/preview.gif',
      tags: ['Media'],
      summary: 'Event Preview',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ event_id: v.string() }))
    .output(v.any()),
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
      v.object({
        camera_name: v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
        start_ts: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        end_ts: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        max_cache_age: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '2592000',
            ),
            v.description('Max cache age in seconds. Default 30 days in seconds.'),
            v.metadata({ default: 2592000 }),
          ),
        ),
      }),
    )
    .output(v.any()),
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
      v.object({
        camera_name: v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
        start_ts: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        end_ts: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        max_cache_age: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '604800',
            ),
            v.description('Max cache age in seconds. Default 7 days in seconds.'),
            v.metadata({ default: 604800 }),
          ),
        ),
      }),
    )
    .output(v.any()),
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
      v.object({
        event_id: v.string(),
        format: v.optional(v.optional(v.picklist(['gif', 'mp4']), 'gif')),
      }),
    )
    .output(v.any()),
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
    .input(v.object({ file_name: v.string() }))
    .output(v.any()),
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
    .input(v.object({ file_name: v.string() }))
    .output(v.any()),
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
      v.object({
        camera_name: v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
        label: v.string(),
      }),
    )
    .output(v.any()),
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
      v.object({
        camera_name: v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
        label: v.string(),
      }),
    )
    .output(v.any()),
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
      v.object({
        camera_name: v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
        label: v.string(),
      }),
    )
    .output(v.any()),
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
      v.object({
        camera_name: v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
        label: v.string(),
      }),
    )
    .output(v.any()),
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
      v.object({
        camera_name: v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
        start_time: v.pipe(v.number(), v.description('Start timestamp for the search range')),
        end_time: v.pipe(v.number(), v.description('End timestamp for the search range')),
        polygon_points: v.pipe(
          v.array(v.array(v.number())),
          v.description('List of [x, y] normalized coordinates (0-1) defining the ROI polygon'),
        ),
        threshold: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(255)), 30),
            v.description('Pixel difference threshold (1-255)'),
          ),
        ),
        min_area: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.minValue(0.1), v.maxValue(100)), 5),
            v.description('Minimum change area as a percentage of the ROI'),
          ),
        ),
        parallel: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description('Enable parallel scanning across segments'),
          ),
        ),
        max_results: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 25),
            v.description('Maximum number of search results to return'),
          ),
        ),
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
      v.object({
        camera_name: v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
        job_id: v.string(),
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
      v.object({
        camera_name: v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
        job_id: v.string(),
      }),
    )
    .output(v.any()),
  getRecordingsStorage: oc
    .route({
      method: 'GET',
      path: '/recordings/storage',
      tags: ['Recordings'],
      summary: 'Get Recordings Storage Usage',
      description: '**Access:** Admin role required.',
      successDescription: 'Successful Response',
    })
    .output(v.any()),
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
      v.object({
        timezone: v.optional(v.optional(v.string(), 'UTC')),
        cameras: v.optional(
          v.optional(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            'all',
          ),
        ),
      }),
    )
    .output(v.any()),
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
      v.object({
        camera_name: v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
        timezone: v.optional(v.optional(v.string(), 'UTC')),
      }),
    )
    .output(v.any()),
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
      v.object({
        camera_name: v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
        after: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        before: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        timelines: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(v.any()),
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
      v.object({
        camera_name: v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
        after: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
      }),
    )
    .output(v.any()),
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
      v.object({
        cameras: v.optional(v.optional(v.string(), 'all')),
        before: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        scale: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '30',
            ),
            v.metadata({ default: 30 }),
          ),
        ),
      }),
    )
    .output(v.array(v.any())),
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
      v.object({
        start: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('Start timestamp (unix)'),
        ),
        end: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('End timestamp (unix)'),
        ),
        keep: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        cameras: v.optional(
          v.optional(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            'all',
          ),
        ),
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
