import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AssociateTrackerConsumerResponseSchema,
  BatchDeleteDevicePositionHistoryResponseSchema,
  BatchGetDevicePositionResponseSchema,
  BatchUpdateDevicePositionResponseSchema,
  CreateTrackerResponseSchema,
  DeleteTrackerResponseSchema,
  DescribeTrackerResponseSchema,
  DevicePositionUpdateSchema,
  DisassociateTrackerConsumerResponseSchema,
  GetDevicePositionHistoryResponseSchema,
  GetDevicePositionResponseSchema,
  IdSchema,
  ListDevicePositionsResponseSchema,
  ListTrackerConsumersResponseSchema,
  ListTrackersResponseSchema,
  TagValueSchema,
  UpdateTrackerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const trackingRouter = t.router({
  postTrackingV0TrackersTrackerNameConsumers: t.procedure
    .input(
      v.object({
        TrackerName: v.pipe(
          v.string(),
          v.regex(/^[-._\w]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        ConsumerArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:([^\/].*)?$/,
            ),
            v.minCodePoints(0),
            v.maxCodePoints(1600),
          ),
          v.description(
            '<p>The Amazon Resource Name (ARN) for the geofence collection to be associated to tracker resource. Used when you need to specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:geofence-collection/ExampleGeofenceCollectionConsumer</code> </p> </li> </ul>',
          ),
        ),
      }),
    )
    .output(AssociateTrackerConsumerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTrackingV0TrackersTrackerNameDeletePositions: t.procedure
    .input(
      v.object({
        TrackerName: v.pipe(
          v.string(),
          v.regex(/^[-._\w]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        DeviceIds: v.pipe(
          v.pipe(v.array(IdSchema), v.minLength(1), v.maxLength(100)),
          v.description(
            '<p>Devices whose position history you want to delete.</p> <ul> <li> <p>For example, for two devices: <code>“DeviceIds” : [DeviceId1,DeviceId2]</code> </p> </li> </ul>',
          ),
        ),
      }),
    )
    .output(BatchDeleteDevicePositionHistoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTrackingV0TrackersTrackerNameGetPositions: t.procedure
    .input(
      v.object({
        TrackerName: v.pipe(v.string(), v.regex(/^[-._\w]+$/), v.minCodePoints(1)),
        DeviceIds: v.pipe(
          v.pipe(v.array(IdSchema), v.minLength(1), v.maxLength(10)),
          v.description(
            '<p>Devices whose position you want to retrieve.</p> <ul> <li> <p>For example, for two devices: <code>device-ids=DeviceId1&amp;device-ids=DeviceId2</code> </p> </li> </ul>',
          ),
        ),
      }),
    )
    .output(BatchGetDevicePositionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTrackingV0TrackersTrackerNamePositions: t.procedure
    .input(
      v.object({
        TrackerName: v.pipe(
          v.string(),
          v.regex(/^[-._\w]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        Updates: v.pipe(
          v.pipe(v.array(DevicePositionUpdateSchema), v.minLength(1), v.maxLength(10)),
          v.description('Contains the position update details for each device.'),
        ),
      }),
    )
    .output(BatchUpdateDevicePositionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTrackingV0Trackers: t.procedure
    .input(
      v.object({
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
            v.description('An optional description for the tracker resource.'),
          ),
        ),
        KmsKeyId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
            v.description(
              'A key identifier for an <a href="https://docs.aws.amazon.com/kms/latest/developerguide/create-keys.html">Amazon Web Services KMS customer managed key</a>. Enter a key ID, key ARN, alias name, or alias ARN.',
            ),
          ),
        ),
        PositionFiltering: v.optional(
          v.pipe(
            v.picklist(['TimeBased', 'DistanceBased', 'AccuracyBased']),
            v.description(
              '<p>Specifies the position filtering for the tracker resource.</p> <p>Valid values:</p> <ul> <li> <p> <code>TimeBased</code> - Location updates are evaluated against linked geofence collections, but not every location update is stored. If your update frequency is more often than 30 seconds, only one update per 30 seconds is stored for each unique device ID. </p> </li> <li> <p> <code>DistanceBased</code> - If the device has moved less than 30 m (98.4 ft), location updates are ignored. Location updates within this area are neither evaluated against linked geofence collections, nor stored. This helps control costs by reducing the number of geofence evaluations and historical device positions to paginate through. Distance-based filtering can also reduce the effects of GPS noise when displaying device trajectories on a map. </p> </li> <li> <p> <code>AccuracyBased</code> - If the device has moved less than the measured accuracy, location updates are ignored. For example, if two consecutive updates from a device have a horizontal accuracy of 5 m and 10 m, the second update is ignored if the device has moved less than 15 m. Ignored location updates are neither evaluated against linked geofence collections, nor stored. This can reduce the effects of GPS noise when displaying device trajectories on a map, and can help control your costs by reducing the number of geofence evaluations. </p> </li> </ul> <p>This field is optional. If not specified, the default value is <code>TimeBased</code>.</p>',
            ),
          ),
        ),
        PricingPlan: v.optional(
          v.pipe(
            v.picklist(['RequestBasedUsage', 'MobileAssetTracking', 'MobileAssetManagement']),
            v.description(
              'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
            ),
          ),
        ),
        PricingPlanDataSource: v.optional(
          v.pipe(v.string(), v.description('This parameter is no longer used.')),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              '<p>Applies one or more tags to the tracker resource. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
            ),
          ),
        ),
        TrackerName: v.pipe(
          v.pipe(v.string(), v.regex(/^[-._\w]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description(
            '<p>The name for the tracker resource.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A-Z, a-z, 0-9) , hyphens (-), periods (.), and underscores (_).</p> </li> <li> <p>Must be a unique tracker resource name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleTracker</code>.</p> </li> </ul>',
          ),
        ),
      }),
    )
    .output(CreateTrackerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrackingV0TrackersTrackerName: t.procedure
    .input(
      v.object({
        TrackerName: v.pipe(
          v.string(),
          v.regex(/^[-._\w]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
      }),
    )
    .output(DescribeTrackerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTrackingV0TrackersTrackerName: t.procedure
    .input(
      v.object({
        TrackerName: v.pipe(
          v.string(),
          v.regex(/^[-._\w]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
      }),
    )
    .output(DeleteTrackerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTrackingV0TrackersTrackerName: t.procedure
    .input(
      v.object({
        TrackerName: v.pipe(
          v.string(),
          v.regex(/^[-._\w]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
            v.description('Updates the description for the tracker resource.'),
          ),
        ),
        PositionFiltering: v.optional(
          v.pipe(
            v.picklist(['TimeBased', 'DistanceBased', 'AccuracyBased']),
            v.description(
              '<p>Updates the position filtering for the tracker resource.</p> <p>Valid values:</p> <ul> <li> <p> <code>TimeBased</code> - Location updates are evaluated against linked geofence collections, but not every location update is stored. If your update frequency is more often than 30 seconds, only one update per 30 seconds is stored for each unique device ID. </p> </li> <li> <p> <code>DistanceBased</code> - If the device has moved less than 30 m (98.4 ft), location updates are ignored. Location updates within this distance are neither evaluated against linked geofence collections, nor stored. This helps control costs by reducing the number of geofence evaluations and historical device positions to paginate through. Distance-based filtering can also reduce the effects of GPS noise when displaying device trajectories on a map. </p> </li> <li> <p> <code>AccuracyBased</code> - If the device has moved less than the measured accuracy, location updates are ignored. For example, if two consecutive updates from a device have a horizontal accuracy of 5 m and 10 m, the second update is ignored if the device has moved less than 15 m. Ignored location updates are neither evaluated against linked geofence collections, nor stored. This helps educe the effects of GPS noise when displaying device trajectories on a map, and can help control costs by reducing the number of geofence evaluations. </p> </li> </ul>',
            ),
          ),
        ),
        PricingPlan: v.optional(
          v.pipe(
            v.picklist(['RequestBasedUsage', 'MobileAssetTracking', 'MobileAssetManagement']),
            v.description(
              'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
            ),
          ),
        ),
        PricingPlanDataSource: v.optional(
          v.pipe(v.string(), v.description('This parameter is no longer used.')),
        ),
      }),
    )
    .output(UpdateTrackerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTrackingV0TrackersTrackerNameConsumersConsumerArn: t.procedure
    .input(
      v.object({
        ConsumerArn: v.pipe(
          v.string(),
          v.regex(
            /^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:([^\/].*)?$/,
          ),
          v.minCodePoints(0),
          v.maxCodePoints(1600),
        ),
        TrackerName: v.pipe(
          v.string(),
          v.regex(/^[-._\w]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
      }),
    )
    .output(DisassociateTrackerConsumerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrackingV0TrackersTrackerNameDevicesDeviceIdPositionsLatest: t.procedure
    .input(
      v.object({
        DeviceId: v.pipe(
          v.string(),
          v.regex(/^[-._\p{L}\p{N}]+$/u),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        TrackerName: v.pipe(
          v.string(),
          v.regex(/^[-._\w]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
      }),
    )
    .output(GetDevicePositionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTrackingV0TrackersTrackerNameDevicesDeviceIdListPositions: t.procedure
    .input(
      v.object({
        DeviceId: v.pipe(
          v.string(),
          v.regex(/^[-._\p{L}\p{N}]+$/u),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        TrackerName: v.pipe(
          v.string(),
          v.regex(/^[-._\w]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        EndTimeExclusive: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              '<p>Specify the end time for the position history in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. By default, the value will be the time that the request is made.</p> <p>Requirement:</p> <ul> <li> <p>The time specified for <code>EndTimeExclusive</code> must be after the time for <code>StartTimeInclusive</code>.</p> </li> </ul>',
            ),
          ),
        ),
        StartTimeInclusive: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              '<p>Specify the start time for the position history in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. By default, the value will be 24 hours prior to the time that the request is made.</p> <p>Requirement:</p> <ul> <li> <p>The time specified for <code>StartTimeInclusive</code> must be before <code>EndTimeExclusive</code>.</p> </li> </ul>',
            ),
          ),
        ),
      }),
    )
    .output(GetDevicePositionHistoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTrackingV0TrackersTrackerNameListPositions: t.procedure
    .input(
      v.object({
        TrackerName: v.pipe(
          v.string(),
          v.regex(/^[-._\w]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListDevicePositionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTrackingV0TrackersTrackerNameListConsumers: t.procedure
    .input(
      v.object({
        TrackerName: v.pipe(
          v.string(),
          v.regex(/^[-._\w]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListTrackerConsumersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTrackingV0ListTrackers: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListTrackersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
