import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const postTrackingV0TrackersTrackerNameConsumers = os
  .route({
    method: 'POST',
    path: '/tracking/v0/trackers/{TrackerName}/consumers',
    description:
      '<p>Creates an association between a geofence collection and a tracker resource. This allows the tracker resource to communicate location data to the linked geofence collection. </p> <p>You can associate up to five geofence collections to each tracker resource.</p> <note> <p>Currently not supported — Cross-account configurations, such as creating associations between a tracker resource in one account and a geofence collection in another account.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      TrackerName: type('string')
        .and(/^[-._\w]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      ConsumerArn: type('string')
        .and(/^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:([^\/].*)?$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN) for the geofence collection to be associated to tracker resource. Used when you need to specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:geofence-collection/ExampleGeofenceCollectionConsumer</code> </p> </li> </ul>',
        ),
    }),
  )
  .output(AssociateTrackerConsumerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTrackingV0TrackersTrackerNameDeletePositions = os
  .route({
    method: 'POST',
    path: '/tracking/v0/trackers/{TrackerName}/delete-positions',
    description: 'Deletes the position history of one or more devices from a tracker resource.',
    successDescription: 'Success',
  })
  .input(
    type({
      TrackerName: type('string')
        .and(/^[-._\w]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      DeviceIds: type(type(IdSchema).array())
        .and(type('1 <= unknown[] <= 100'))
        .describe(
          '<p>Devices whose position history you want to delete.</p> <ul> <li> <p>For example, for two devices: <code>“DeviceIds” : [DeviceId1,DeviceId2]</code> </p> </li> </ul>',
        ),
    }),
  )
  .output(BatchDeleteDevicePositionHistoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTrackingV0TrackersTrackerNameGetPositions = os
  .route({
    method: 'POST',
    path: '/tracking/v0/trackers/{TrackerName}/get-positions',
    description: 'Lists the latest device positions for requested devices.',
    successDescription: 'Success',
  })
  .input(
    type({
      TrackerName: type('string')
        .and(/^[-._\w]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      DeviceIds: type(type(IdSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe(
          '<p>Devices whose position you want to retrieve.</p> <ul> <li> <p>For example, for two devices: <code>device-ids=DeviceId1&amp;device-ids=DeviceId2</code> </p> </li> </ul>',
        ),
    }),
  )
  .output(BatchGetDevicePositionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTrackingV0TrackersTrackerNamePositions = os
  .route({
    method: 'POST',
    path: '/tracking/v0/trackers/{TrackerName}/positions',
    description:
      '<p>Uploads position update data for one or more devices to a tracker resource. Amazon Location uses the data when it reports the last known device position and position history. Amazon Location retains location data for 30 days.</p> <note> <p>Position updates are handled based on the <code>PositionFiltering</code> property of the tracker. When <code>PositionFiltering</code> is set to <code>TimeBased</code>, updates are evaluated against linked geofence collections, and location data is stored at a maximum of one position per 30 second interval. If your update frequency is more often than every 30 seconds, only one update per 30 seconds is stored for each unique device ID.</p> <p>When <code>PositionFiltering</code> is set to <code>DistanceBased</code> filtering, location data is stored and evaluated against linked geofence collections only if the device has moved more than 30 m (98.4 ft).</p> <p>When <code>PositionFiltering</code> is set to <code>AccuracyBased</code> filtering, location data is stored and evaluated against linked geofence collections only if the device has moved more than the measured accuracy. For example, if two consecutive updates from a device have a horizontal accuracy of 5 m and 10 m, the second update is neither stored or evaluated if the device has moved less than 15 m. If <code>PositionFiltering</code> is set to <code>AccuracyBased</code> filtering, Amazon Location uses the default value <code>{ "Horizontal": 0}</code> when accuracy is not provided on a <code>DevicePositionUpdate</code>.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      TrackerName: type('string')
        .and(/^[-._\w]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      Updates: type(type(DevicePositionUpdateSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe('Contains the position update details for each device.'),
    }),
  )
  .output(BatchUpdateDevicePositionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTrackingV0Trackers = os
  .route({
    method: 'POST',
    path: '/tracking/v0/trackers',
    description:
      'Creates a tracker resource in your Amazon Web Services account, which lets you retrieve current and historical location of devices.',
    successDescription: 'Success',
  })
  .input(
    type({
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('An optional description for the tracker resource.'),
      'KmsKeyId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'A key identifier for an <a href="https://docs.aws.amazon.com/kms/latest/developerguide/create-keys.html">Amazon Web Services KMS customer managed key</a>. Enter a key ID, key ARN, alias name, or alias ARN.',
        ),
      'PositionFiltering?': type("'TimeBased' | 'DistanceBased' | 'AccuracyBased'").describe(
        '<p>Specifies the position filtering for the tracker resource.</p> <p>Valid values:</p> <ul> <li> <p> <code>TimeBased</code> - Location updates are evaluated against linked geofence collections, but not every location update is stored. If your update frequency is more often than 30 seconds, only one update per 30 seconds is stored for each unique device ID. </p> </li> <li> <p> <code>DistanceBased</code> - If the device has moved less than 30 m (98.4 ft), location updates are ignored. Location updates within this area are neither evaluated against linked geofence collections, nor stored. This helps control costs by reducing the number of geofence evaluations and historical device positions to paginate through. Distance-based filtering can also reduce the effects of GPS noise when displaying device trajectories on a map. </p> </li> <li> <p> <code>AccuracyBased</code> - If the device has moved less than the measured accuracy, location updates are ignored. For example, if two consecutive updates from a device have a horizontal accuracy of 5 m and 10 m, the second update is ignored if the device has moved less than 15 m. Ignored location updates are neither evaluated against linked geofence collections, nor stored. This can reduce the effects of GPS noise when displaying device trajectories on a map, and can help control your costs by reducing the number of geofence evaluations. </p> </li> </ul> <p>This field is optional. If not specified, the default value is <code>TimeBased</code>.</p>',
      ),
      'PricingPlan?': type(
        "'RequestBasedUsage' | 'MobileAssetTracking' | 'MobileAssetManagement'",
      ).describe(
        'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
      ),
      'PricingPlanDataSource?': type('string').describe('This parameter is no longer used.'),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        '<p>Applies one or more tags to the tracker resource. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
      ),
      TrackerName: type('string')
        .and(/^[-._\w]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          '<p>The name for the tracker resource.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A-Z, a-z, 0-9) , hyphens (-), periods (.), and underscores (_).</p> </li> <li> <p>Must be a unique tracker resource name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleTracker</code>.</p> </li> </ul>',
        ),
    }),
  )
  .output(CreateTrackerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTrackingV0TrackersTrackerName = os
  .route({
    method: 'GET',
    path: '/tracking/v0/trackers/{TrackerName}',
    description: 'Retrieves the tracker resource details.',
    successDescription: 'Success',
  })
  .input(
    type({
      TrackerName: type('string')
        .and(/^[-._\w]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    }),
  )
  .output(DescribeTrackerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTrackingV0TrackersTrackerName = os
  .route({
    method: 'DELETE',
    path: '/tracking/v0/trackers/{TrackerName}',
    description:
      "<p>Deletes a tracker resource from your Amazon Web Services account.</p> <note> <p>This operation deletes the resource permanently. If the tracker resource is in use, you may encounter an error. Make sure that the target resource isn't a dependency for your applications.</p> </note>",
    successDescription: 'Success',
  })
  .input(
    type({
      TrackerName: type('string')
        .and(/^[-._\w]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    }),
  )
  .output(DeleteTrackerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTrackingV0TrackersTrackerName = os
  .route({
    method: 'PATCH',
    path: '/tracking/v0/trackers/{TrackerName}',
    description: 'Updates the specified properties of a given tracker resource.',
    successDescription: 'Success',
  })
  .input(
    type({
      TrackerName: type('string')
        .and(/^[-._\w]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('Updates the description for the tracker resource.'),
      'PositionFiltering?': type("'TimeBased' | 'DistanceBased' | 'AccuracyBased'").describe(
        '<p>Updates the position filtering for the tracker resource.</p> <p>Valid values:</p> <ul> <li> <p> <code>TimeBased</code> - Location updates are evaluated against linked geofence collections, but not every location update is stored. If your update frequency is more often than 30 seconds, only one update per 30 seconds is stored for each unique device ID. </p> </li> <li> <p> <code>DistanceBased</code> - If the device has moved less than 30 m (98.4 ft), location updates are ignored. Location updates within this distance are neither evaluated against linked geofence collections, nor stored. This helps control costs by reducing the number of geofence evaluations and historical device positions to paginate through. Distance-based filtering can also reduce the effects of GPS noise when displaying device trajectories on a map. </p> </li> <li> <p> <code>AccuracyBased</code> - If the device has moved less than the measured accuracy, location updates are ignored. For example, if two consecutive updates from a device have a horizontal accuracy of 5 m and 10 m, the second update is ignored if the device has moved less than 15 m. Ignored location updates are neither evaluated against linked geofence collections, nor stored. This helps educe the effects of GPS noise when displaying device trajectories on a map, and can help control costs by reducing the number of geofence evaluations. </p> </li> </ul>',
      ),
      'PricingPlan?': type(
        "'RequestBasedUsage' | 'MobileAssetTracking' | 'MobileAssetManagement'",
      ).describe(
        'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
      ),
      'PricingPlanDataSource?': type('string').describe('This parameter is no longer used.'),
    }),
  )
  .output(UpdateTrackerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTrackingV0TrackersTrackerNameConsumersConsumerArn = os
  .route({
    method: 'DELETE',
    path: '/tracking/v0/trackers/{TrackerName}/consumers/{ConsumerArn}',
    description:
      '<p>Removes the association between a tracker resource and a geofence collection.</p> <note> <p>Once you unlink a tracker resource from a geofence collection, the tracker positions will no longer be automatically evaluated against geofences.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      ConsumerArn: type('string')
        .and(/^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:([^\/].*)?$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      TrackerName: type('string')
        .and(/^[-._\w]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    }),
  )
  .output(DisassociateTrackerConsumerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTrackingV0TrackersTrackerNameDevicesDeviceIdPositionsLatest = os
  .route({
    method: 'GET',
    path: '/tracking/v0/trackers/{TrackerName}/devices/{DeviceId}/positions/latest',
    description:
      "<p>Retrieves a device's most recent position according to its sample time.</p> <note> <p>Device positions are deleted after 30 days.</p> </note>",
    successDescription: 'Success',
  })
  .input(
    type({
      DeviceId: type('string')
        .and(/^[-._\p{L}\p{N}]+$/u)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      TrackerName: type('string')
        .and(/^[-._\w]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    }),
  )
  .output(GetDevicePositionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTrackingV0TrackersTrackerNameDevicesDeviceIdListPositions = os
  .route({
    method: 'POST',
    path: '/tracking/v0/trackers/{TrackerName}/devices/{DeviceId}/list-positions',
    description:
      '<p>Retrieves the device position history from a tracker resource within a specified range of time.</p> <note> <p>Device positions are deleted after 30 days.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      DeviceId: type('string')
        .and(/^[-._\p{L}\p{N}]+$/u)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      TrackerName: type('string')
        .and(/^[-._\w]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'EndTimeExclusive?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        '<p>Specify the end time for the position history in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. By default, the value will be the time that the request is made.</p> <p>Requirement:</p> <ul> <li> <p>The time specified for <code>EndTimeExclusive</code> must be after the time for <code>StartTimeInclusive</code>.</p> </li> </ul>',
      ),
      'StartTimeInclusive?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        '<p>Specify the start time for the position history in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. By default, the value will be 24 hours prior to the time that the request is made.</p> <p>Requirement:</p> <ul> <li> <p>The time specified for <code>StartTimeInclusive</code> must be before <code>EndTimeExclusive</code>.</p> </li> </ul>',
      ),
    }),
  )
  .output(GetDevicePositionHistoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTrackingV0TrackersTrackerNameListPositions = os
  .route({
    method: 'POST',
    path: '/tracking/v0/trackers/{TrackerName}/list-positions',
    description: 'A batch request to retrieve all device positions.',
    successDescription: 'Success',
  })
  .input(
    type({
      TrackerName: type('string')
        .and(/^[-._\w]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListDevicePositionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTrackingV0TrackersTrackerNameListConsumers = os
  .route({
    method: 'POST',
    path: '/tracking/v0/trackers/{TrackerName}/list-consumers',
    description: 'Lists geofence collections currently associated to the given tracker resource.',
    successDescription: 'Success',
  })
  .input(
    type({
      TrackerName: type('string')
        .and(/^[-._\w]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListTrackerConsumersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTrackingV0ListTrackers = os
  .route({
    method: 'POST',
    path: '/tracking/v0/list-trackers',
    description: 'Lists tracker resources in your Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListTrackersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
