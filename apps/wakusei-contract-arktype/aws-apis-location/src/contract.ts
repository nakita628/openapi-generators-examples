import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  ApiKeyRestrictionsAllowActionsListSchema,
  ApiKeyRestrictionsAllowReferersListSchema,
  ApiKeyRestrictionsAllowResourcesListSchema,
  AssociateTrackerConsumerResponseSchema,
  BatchDeleteDevicePositionHistoryResponseSchema,
  BatchDeleteGeofenceResponseSchema,
  BatchEvaluateGeofencesResponseSchema,
  BatchGetDevicePositionResponseSchema,
  BatchPutGeofenceRequestEntrySchema,
  BatchPutGeofenceResponseSchema,
  BatchUpdateDevicePositionResponseSchema,
  BooleanSchema,
  CalculateRouteMatrixResponseSchema,
  CalculateRouteResponseSchema,
  CircleSchema,
  CountryCodeSchema,
  CreateGeofenceCollectionResponseSchema,
  CreateKeyResponseSchema,
  CreateMapResponseSchema,
  CreatePlaceIndexResponseSchema,
  CreateRouteCalculatorResponseSchema,
  CreateTrackerResponseSchema,
  DeleteGeofenceCollectionResponseSchema,
  DeleteKeyResponseSchema,
  DeleteMapResponseSchema,
  DeletePlaceIndexResponseSchema,
  DeleteRouteCalculatorResponseSchema,
  DeleteTrackerResponseSchema,
  DescribeGeofenceCollectionResponseSchema,
  DescribeKeyResponseSchema,
  DescribeMapResponseSchema,
  DescribePlaceIndexResponseSchema,
  DescribeRouteCalculatorResponseSchema,
  DescribeTrackerResponseSchema,
  DevicePositionUpdateSchema,
  DisassociateTrackerConsumerResponseSchema,
  DoubleSchema,
  GetDevicePositionHistoryResponseSchema,
  GetDevicePositionResponseSchema,
  GetGeofenceResponseSchema,
  GetMapGlyphsResponseSchema,
  GetMapSpritesResponseSchema,
  GetMapStyleDescriptorResponseSchema,
  GetMapTileResponseSchema,
  GetPlaceResponseSchema,
  IdSchema,
  IntendedUseSchema,
  LinearRingsSchema,
  ListDevicePositionsResponseSchema,
  ListGeofenceCollectionsResponseSchema,
  ListGeofencesResponseSchema,
  ListKeysResponseSchema,
  ListMapsResponseSchema,
  ListPlaceIndexesResponseSchema,
  ListRouteCalculatorsResponseSchema,
  ListTagsForResourceResponseSchema,
  ListTrackerConsumersResponseSchema,
  ListTrackersResponseSchema,
  MapStyleSchema,
  PositionSchema,
  PutGeofenceResponseSchema,
  SearchPlaceIndexForPositionResponseSchema,
  SearchPlaceIndexForSuggestionsResponseSchema,
  SearchPlaceIndexForTextResponseSchema,
  StatusSchema,
  StringSchema,
  TagResourceResponseSchema,
  TagValueSchema,
  TruckDimensionsSchema,
  TruckWeightSchema,
  UntagResourceResponseSchema,
  UpdateGeofenceCollectionResponseSchema,
  UpdateKeyResponseSchema,
  UpdateMapResponseSchema,
  UpdatePlaceIndexResponseSchema,
  UpdateRouteCalculatorResponseSchema,
  UpdateTrackerResponseSchema,
} from './components'

export const contract = {
  postTrackingV0TrackersTrackerNameConsumers: oc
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
    .output(AssociateTrackerConsumerResponseSchema),
  postTrackingV0TrackersTrackerNameDeletePositions: oc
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
    .output(BatchDeleteDevicePositionHistoryResponseSchema),
  postGeofencingV0CollectionsCollectionNameDeleteGeofences: oc
    .route({
      method: 'POST',
      path: '/geofencing/v0/collections/{CollectionName}/delete-geofences',
      description:
        '<p>Deletes a batch of geofences from a geofence collection.</p> <note> <p>This operation deletes the resource permanently.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      type({
        CollectionName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        GeofenceIds: type(type(IdSchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe('The batch of geofences to be deleted.'),
      }),
    )
    .output(BatchDeleteGeofenceResponseSchema),
  postGeofencingV0CollectionsCollectionNamePositions: oc
    .route({
      method: 'POST',
      path: '/geofencing/v0/collections/{CollectionName}/positions',
      description:
        '<p>Evaluates device positions against the geofence geometries from a given geofence collection.</p> <p>This operation always returns an empty response because geofences are asynchronously evaluated. The evaluation determines if the device has entered or exited a geofenced area, and then publishes one of the following events to Amazon EventBridge:</p> <ul> <li> <p> <code>ENTER</code> if Amazon Location determines that the tracked device has entered a geofenced area.</p> </li> <li> <p> <code>EXIT</code> if Amazon Location determines that the tracked device has exited a geofenced area.</p> </li> </ul> <note> <p>The last geofence that a device was observed within is tracked for 30 days after the most recent device position update.</p> </note> <note> <p>Geofence evaluation uses the given device position. It does not account for the optional <code>Accuracy</code> of a <code>DevicePositionUpdate</code>.</p> </note> <note> <p>The <code>DeviceID</code> is used as a string to represent the device. You do not need to have a <code>Tracker</code> associated with the <code>DeviceID</code>.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      type({
        CollectionName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        DevicePositionUpdates: type(type(DevicePositionUpdateSchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe(
            'Contains device details for each device to be evaluated against the given geofence collection.',
          ),
      }),
    )
    .output(BatchEvaluateGeofencesResponseSchema),
  postTrackingV0TrackersTrackerNameGetPositions: oc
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
    .output(BatchGetDevicePositionResponseSchema),
  postGeofencingV0CollectionsCollectionNamePutGeofences: oc
    .route({
      method: 'POST',
      path: '/geofencing/v0/collections/{CollectionName}/put-geofences',
      description:
        'A batch request for storing geofence geometries into a given geofence collection, or updates the geometry of an existing geofence if a geofence ID is included in the request.',
      successDescription: 'Success',
    })
    .input(
      type({
        CollectionName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        Entries: type(type(BatchPutGeofenceRequestEntrySchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe('The batch of geofences to be stored in a geofence collection.'),
      }),
    )
    .output(BatchPutGeofenceResponseSchema),
  postTrackingV0TrackersTrackerNamePositions: oc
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
    .output(BatchUpdateDevicePositionResponseSchema),
  postRoutesV0CalculatorsCalculatorNameCalculateRoute: oc
    .route({
      method: 'POST',
      path: '/routes/v0/calculators/{CalculatorName}/calculate/route',
      description:
        '<p> <a href="https://docs.aws.amazon.com/location/latest/developerguide/calculate-route.html">Calculates a route</a> given the following required parameters: <code>DeparturePosition</code> and <code>DestinationPosition</code>. Requires that you first <a href="https://docs.aws.amazon.com/location-routes/latest/APIReference/API_CreateRouteCalculator.html">create a route calculator resource</a>.</p> <p>By default, a request that doesn\'t specify a departure time uses the best time of day to travel with the best traffic conditions when calculating the route.</p> <p>Additional options include:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/location/latest/developerguide/departure-time.html">Specifying a departure time</a> using either <code>DepartureTime</code> or <code>DepartNow</code>. This calculates a route based on predictive traffic data at the given time. </p> <note> <p>You can\'t specify both <code>DepartureTime</code> and <code>DepartNow</code> in a single request. Specifying both parameters returns a validation error.</p> </note> </li> <li> <p> <a href="https://docs.aws.amazon.com/location/latest/developerguide/travel-mode.html">Specifying a travel mode</a> using TravelMode sets the transportation mode used to calculate the routes. This also lets you specify additional route preferences in <code>CarModeOptions</code> if traveling by <code>Car</code>, or <code>TruckModeOptions</code> if traveling by <code>Truck</code>.</p> <note> <p>If you specify <code>walking</code> for the travel mode and your data provider is Esri, the start and destination must be within 40km.</p> </note> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      type({
        CalculatorName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'CarModeOptions?': type({
          'AvoidFerries?': type(BooleanSchema).and(
            type('unknown').describe(
              '<p>Avoids ferries when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
            ),
          ),
          'AvoidTolls?': type(BooleanSchema).and(
            type('unknown').describe(
              '<p>Avoids tolls when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
            ),
          ),
        }).describe(
          'Contains details about additional route preferences for requests that specify <code>TravelMode</code> as <code>Car</code>.',
        ),
        'DepartNow?': type('boolean').describe(
          '<p>Sets the time of departure as the current time. Uses the current time to calculate a route. Otherwise, the best time of day to travel with the best traffic conditions is used to calculate the route.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
        ),
        DeparturePosition: type(type(DoubleSchema).array())
          .and(type('unknown[] == 2'))
          .describe(
            '<p>The start position for the route. Defined in <a href="https://earth-info.nga.mil/index.php?dir=wgs84&amp;action=wgs84">World Geodetic System (WGS 84)</a> format: <code>[longitude, latitude]</code>.</p> <ul> <li> <p>For example, <code>[-123.115, 49.285]</code> </p> </li> </ul> <note> <p>If you specify a departure that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">moves the position to the nearest road</a>. If Esri is the provider for your route calculator, specifying a route that is longer than 400 km returns a <code>400 RoutesValidationException</code> error.</p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
          ),
        'DepartureTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          '<p>Specifies the desired time of departure. Uses the given time to calculate the route. Otherwise, the best time of day to travel with the best traffic conditions is used to calculate the route.</p> <note> <p>Setting a departure time in the past returns a <code>400 ValidationException</code> error.</p> </note> <ul> <li> <p>In <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. For example, <code>2020–07-2T12:15:20.000Z+01:00</code> </p> </li> </ul>',
        ),
        DestinationPosition: type(type(DoubleSchema).array())
          .and(type('unknown[] == 2'))
          .describe(
            '<p>The finish position for the route. Defined in <a href="https://earth-info.nga.mil/index.php?dir=wgs84&amp;action=wgs84">World Geodetic System (WGS 84)</a> format: <code>[longitude, latitude]</code>.</p> <ul> <li> <p> For example, <code>[-122.339, 47.615]</code> </p> </li> </ul> <note> <p>If you specify a destination that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">moves the position to the nearest road</a>. </p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
          ),
        'DistanceUnit?': type("'Kilometers' | 'Miles'").describe(
          '<p>Set the unit system to specify the distance.</p> <p>Default Value: <code>Kilometers</code> </p>',
        ),
        'IncludeLegGeometry?': type('boolean').describe(
          '<p>Set to include the geometry details in the result for each path between a pair of positions.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
        ),
        'TravelMode?': type("'Car' | 'Truck' | 'Walking' | 'Bicycle' | 'Motorcycle'").describe(
          '<p>Specifies the mode of transport when calculating a route. Used in estimating the speed of travel and road compatibility. You can choose <code>Car</code>, <code>Truck</code>, <code>Walking</code>, <code>Bicycle</code> or <code>Motorcycle</code> as options for the <code>TravelMode</code>.</p> <note> <p> <code>Bicycle</code> and <code>Motorcycle</code> are only valid when using Grab as a data provider, and only within Southeast Asia.</p> <p> <code>Truck</code> is not available for Grab.</p> <p>For more details on the using Grab for routing, including areas of coverage, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps</a> in the <i>Amazon Location Service Developer Guide</i>.</p> </note> <p>The <code>TravelMode</code> you specify also determines how you specify route preferences: </p> <ul> <li> <p>If traveling by <code>Car</code> use the <code>CarModeOptions</code> parameter.</p> </li> <li> <p>If traveling by <code>Truck</code> use the <code>TruckModeOptions</code> parameter.</p> </li> </ul> <p>Default Value: <code>Car</code> </p>',
        ),
        'TruckModeOptions?': type({
          'AvoidFerries?': type(BooleanSchema).and(
            type('unknown').describe(
              '<p>Avoids ferries when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
            ),
          ),
          'AvoidTolls?': type(BooleanSchema).and(
            type('unknown').describe(
              '<p>Avoids tolls when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
            ),
          ),
          'Dimensions?': type(TruckDimensionsSchema).and(
            type('unknown').describe(
              "Specifies the truck's dimension specifications including length, height, width, and unit of measurement. Used to avoid roads that can't support the truck's dimensions.",
            ),
          ),
          'Weight?': type(TruckWeightSchema).and(
            type('unknown').describe(
              "Specifies the truck's weight specifications including total weight and unit of measurement. Used to avoid roads that can't support the truck's weight.",
            ),
          ),
        }).describe(
          'Contains details about additional route preferences for requests that specify <code>TravelMode</code> as <code>Truck</code>.',
        ),
        'WaypointPositions?': type(type(PositionSchema).array())
          .and(type('0 <= unknown[] <= 23'))
          .describe(
            '<p>Specifies an ordered list of up to 23 intermediate positions to include along a route between the departure position and destination position. </p> <ul> <li> <p>For example, from the <code>DeparturePosition</code> <code>[-123.115, 49.285]</code>, the route follows the order that the waypoint positions are given <code>[[-122.757, 49.0021],[-122.349, 47.620]]</code> </p> </li> </ul> <note> <p>If you specify a waypoint position that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">moves the position to the nearest road</a>. </p> <p>Specifying more than 23 waypoints returns a <code>400 ValidationException</code> error.</p> <p>If Esri is the provider for your route calculator, specifying a route that is longer than 400 km returns a <code>400 RoutesValidationException</code> error.</p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
          ),
      }),
    )
    .output(CalculateRouteResponseSchema),
  postRoutesV0CalculatorsCalculatorNameCalculateRouteMatrix: oc
    .route({
      method: 'POST',
      path: '/routes/v0/calculators/{CalculatorName}/calculate/route-matrix',
      description:
        '<p> <a href="https://docs.aws.amazon.com/location/latest/developerguide/calculate-route-matrix.html"> Calculates a route matrix</a> given the following required parameters: <code>DeparturePositions</code> and <code>DestinationPositions</code>. <code>CalculateRouteMatrix</code> calculates routes and returns the travel time and travel distance from each departure position to each destination position in the request. For example, given departure positions A and B, and destination positions X and Y, <code>CalculateRouteMatrix</code> will return time and distance for routes from A to X, A to Y, B to X, and B to Y (in that order). The number of results returned (and routes calculated) will be the number of <code>DeparturePositions</code> times the number of <code>DestinationPositions</code>.</p> <note> <p>Your account is charged for each route calculated, not the number of requests.</p> </note> <p>Requires that you first <a href="https://docs.aws.amazon.com/location-routes/latest/APIReference/API_CreateRouteCalculator.html">create a route calculator resource</a>.</p> <p>By default, a request that doesn\'t specify a departure time uses the best time of day to travel with the best traffic conditions when calculating routes.</p> <p>Additional options include:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/location/latest/developerguide/departure-time.html"> Specifying a departure time</a> using either <code>DepartureTime</code> or <code>DepartNow</code>. This calculates routes based on predictive traffic data at the given time. </p> <note> <p>You can\'t specify both <code>DepartureTime</code> and <code>DepartNow</code> in a single request. Specifying both parameters returns a validation error.</p> </note> </li> <li> <p> <a href="https://docs.aws.amazon.com/location/latest/developerguide/travel-mode.html">Specifying a travel mode</a> using TravelMode sets the transportation mode used to calculate the routes. This also lets you specify additional route preferences in <code>CarModeOptions</code> if traveling by <code>Car</code>, or <code>TruckModeOptions</code> if traveling by <code>Truck</code>.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      type({
        CalculatorName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'CarModeOptions?': type({
          'AvoidFerries?': type(BooleanSchema).and(
            type('unknown').describe(
              '<p>Avoids ferries when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
            ),
          ),
          'AvoidTolls?': type(BooleanSchema).and(
            type('unknown').describe(
              '<p>Avoids tolls when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
            ),
          ),
        }).describe(
          'Contains details about additional route preferences for requests that specify <code>TravelMode</code> as <code>Car</code>.',
        ),
        'DepartNow?': type('boolean').describe(
          "<p>Sets the time of departure as the current time. Uses the current time to calculate the route matrix. You can't set both <code>DepartureTime</code> and <code>DepartNow</code>. If neither is set, the best time of day to travel with the best traffic conditions is used to calculate the route matrix.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>",
        ),
        DeparturePositions: type(type(PositionSchema).array())
          .and(type('1 <= unknown[] <= 350'))
          .describe(
            '<p>The list of departure (origin) positions for the route matrix. An array of points, each of which is itself a 2-value array defined in <a href="https://earth-info.nga.mil/GandG/wgs84/index.html">WGS 84</a> format: <code>[longitude, latitude]</code>. For example, <code>[-123.115, 49.285]</code>.</p> <important> <p>Depending on the data provider selected in the route calculator resource there may be additional restrictions on the inputs you can choose. See <a href="https://docs.aws.amazon.com/location/latest/developerguide/calculate-route-matrix.html#matrix-routing-position-limits"> Position restrictions</a> in the <i>Amazon Location Service Developer Guide</i>.</p> </important> <note> <p>For route calculators that use Esri as the data provider, if you specify a departure that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html"> moves the position to the nearest road</a>. The snapped value is available in the result in <code>SnappedDeparturePositions</code>.</p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
          ),
        'DepartureTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          '<p>Specifies the desired time of departure. Uses the given time to calculate the route matrix. You can\'t set both <code>DepartureTime</code> and <code>DepartNow</code>. If neither is set, the best time of day to travel with the best traffic conditions is used to calculate the route matrix.</p> <note> <p>Setting a departure time in the past returns a <code>400 ValidationException</code> error.</p> </note> <ul> <li> <p>In <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. For example, <code>2020–07-2T12:15:20.000Z+01:00</code> </p> </li> </ul>',
        ),
        DestinationPositions: type(type(PositionSchema).array())
          .and(type('1 <= unknown[] <= 350'))
          .describe(
            '<p>The list of destination positions for the route matrix. An array of points, each of which is itself a 2-value array defined in <a href="https://earth-info.nga.mil/GandG/wgs84/index.html">WGS 84</a> format: <code>[longitude, latitude]</code>. For example, <code>[-122.339, 47.615]</code> </p> <important> <p>Depending on the data provider selected in the route calculator resource there may be additional restrictions on the inputs you can choose. See <a href="https://docs.aws.amazon.com/location/latest/developerguide/calculate-route-matrix.html#matrix-routing-position-limits"> Position restrictions</a> in the <i>Amazon Location Service Developer Guide</i>.</p> </important> <note> <p>For route calculators that use Esri as the data provider, if you specify a destination that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html"> moves the position to the nearest road</a>. The snapped value is available in the result in <code>SnappedDestinationPositions</code>.</p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
          ),
        'DistanceUnit?': type("'Kilometers' | 'Miles'").describe(
          '<p>Set the unit system to specify the distance.</p> <p>Default Value: <code>Kilometers</code> </p>',
        ),
        'TravelMode?': type("'Car' | 'Truck' | 'Walking' | 'Bicycle' | 'Motorcycle'").describe(
          '<p>Specifies the mode of transport when calculating a route. Used in estimating the speed of travel and road compatibility.</p> <p>The <code>TravelMode</code> you specify also determines how you specify route preferences: </p> <ul> <li> <p>If traveling by <code>Car</code> use the <code>CarModeOptions</code> parameter.</p> </li> <li> <p>If traveling by <code>Truck</code> use the <code>TruckModeOptions</code> parameter.</p> </li> </ul> <note> <p> <code>Bicycle</code> or <code>Motorcycle</code> are only valid when using <code>Grab</code> as a data provider, and only within Southeast Asia.</p> <p> <code>Truck</code> is not available for Grab.</p> <p>For more information about using Grab as a data provider, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps</a> in the <i>Amazon Location Service Developer Guide</i>.</p> </note> <p>Default Value: <code>Car</code> </p>',
        ),
        'TruckModeOptions?': type({
          'AvoidFerries?': type(BooleanSchema).and(
            type('unknown').describe(
              '<p>Avoids ferries when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
            ),
          ),
          'AvoidTolls?': type(BooleanSchema).and(
            type('unknown').describe(
              '<p>Avoids tolls when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
            ),
          ),
          'Dimensions?': type(TruckDimensionsSchema).and(
            type('unknown').describe(
              "Specifies the truck's dimension specifications including length, height, width, and unit of measurement. Used to avoid roads that can't support the truck's dimensions.",
            ),
          ),
          'Weight?': type(TruckWeightSchema).and(
            type('unknown').describe(
              "Specifies the truck's weight specifications including total weight and unit of measurement. Used to avoid roads that can't support the truck's weight.",
            ),
          ),
        }).describe(
          'Contains details about additional route preferences for requests that specify <code>TravelMode</code> as <code>Truck</code>.',
        ),
      }),
    )
    .output(CalculateRouteMatrixResponseSchema),
  postGeofencingV0Collections: oc
    .route({
      method: 'POST',
      path: '/geofencing/v0/collections',
      description: 'Creates a geofence collection, which manages and stores geofences.',
      successDescription: 'Success',
    })
    .input(
      type({
        CollectionName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            '<p>A custom name for the geofence collection.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_). </p> </li> <li> <p>Must be a unique geofence collection name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleGeofenceCollection</code>.</p> </li> </ul>',
          ),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('An optional description for the geofence collection.'),
        'KmsKeyId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'A key identifier for an <a href="https://docs.aws.amazon.com/kms/latest/developerguide/create-keys.html">Amazon Web Services KMS customer managed key</a>. Enter a key ID, key ARN, alias name, or alias ARN. ',
          ),
        'PricingPlan?': type(
          "'RequestBasedUsage' | 'MobileAssetTracking' | 'MobileAssetManagement'",
        ).describe(
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
        ),
        'PricingPlanDataSource?': type('string').describe('This parameter is no longer used.'),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          '<p>Applies one or more tags to the geofence collection. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
        ),
      }),
    )
    .output(CreateGeofenceCollectionResponseSchema),
  postMetadataV0Keys: oc
    .route({
      method: 'POST',
      path: '/metadata/v0/keys',
      description:
        '<p>Creates an API key resource in your Amazon Web Services account, which lets you grant <code>geo:GetMap*</code> actions for Amazon Location Map resources to the API key bearer.</p> <important> <p>The API keys feature is in preview. We may add, change, or remove features before announcing general availability. For more information, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/using-apikeys.html">Using API keys</a>.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      type({
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('An optional description for the API key resource.'),
        'ExpireTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The optional timestamp for when the API key resource will expire in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. One of <code>NoExpiry</code> or <code>ExpireTime</code> must be set.',
        ),
        KeyName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            '<p>A custom name for the API key resource.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_). </p> </li> <li> <p>Must be a unique API key name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleAPIKey</code>.</p> </li> </ul>',
          ),
        'NoExpiry?': type('boolean').describe(
          'Optionally set to <code>true</code> to set no expiration time for the API key. One of <code>NoExpiry</code> or <code>ExpireTime</code> must be set.',
        ),
        Restrictions: type({
          'AllowActions?': type(ApiKeyRestrictionsAllowActionsListSchema).and(
            type('unknown').describe(
              '<p>A list of allowed actions that an API key resource grants permissions to perform</p> <note> <p>Currently, the only valid action is <code>geo:GetMap*</code> as an input to the list. For example, <code>["geo:GetMap*"]</code> is valid but <code>["geo:GetMapTile"]</code> is not.</p> </note>',
            ),
          ),
          'AllowReferers?': type(ApiKeyRestrictionsAllowReferersListSchema).and(
            type('unknown').describe(
              '<p>An optional list of allowed HTTP referers for which requests must originate from. Requests using this API key from other domains will not be allowed.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9) or any symbols in this list <code>$\\-._+!*`(),;/?:@=&amp;</code> </p> </li> <li> <p>May contain a percent (%) if followed by 2 hexadecimal digits (A-F, a-f, 0-9); this is used for URL encoding purposes.</p> </li> <li> <p>May contain wildcard characters question mark (?) and asterisk (*).</p> <p>Question mark (?) will replace any single character (including hexadecimal digits).</p> <p>Asterisk (*) will replace any multiple characters (including multiple hexadecimal digits).</p> </li> <li> <p>No spaces allowed. For example, <code>https://example.com</code>.</p> </li> </ul>',
            ),
          ),
          'AllowResources?': type(ApiKeyRestrictionsAllowResourcesListSchema).and(
            type('unknown').describe(
              '<p>A list of allowed resource ARNs that a API key bearer can perform actions on</p> <p>For more information about ARN format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p> <note> <p>In this preview, you can allow only map resources.</p> </note> <p>Requirements:</p> <ul> <li> <p>Must be prefixed with <code>arn</code>.</p> </li> <li> <p> <code>partition</code> and <code>service</code> must not be empty and should begin with only alphanumeric characters (A–Z, a–z, 0–9) and contain only alphanumeric numbers, hyphens (-) and periods (.).</p> </li> <li> <p> <code>region</code> and <code>account-id</code> can be empty or should begin with only alphanumeric characters (A–Z, a–z, 0–9) and contain only alphanumeric numbers, hyphens (-) and periods (.).</p> </li> <li> <p> <code>resource-id</code> can begin with any character except for forward slash (/) and contain any characters after, including forward slashes to form a path.</p> <p> <code>resource-id</code> can also include wildcard characters, denoted by an asterisk (*).</p> </li> <li> <p> <code>arn</code>, <code>partition</code>, <code>service</code>, <code>region</code>, <code>account-id</code> and <code>resource-id</code> must be delimited by a colon (:).</p> </li> <li> <p>No spaces allowed. For example, <code>arn:aws:geo:region:<i>account-id</i>:map/ExampleMap*</code>.</p> </li> </ul>',
            ),
          ),
        }).describe(
          'API Restrictions on the allowed actions, resources, and referers for an API key resource.',
        ),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          '<p>Applies one or more tags to the map resource. A tag is a key-value pair that helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
        ),
      }),
    )
    .output(CreateKeyResponseSchema),
  postMapsV0Maps: oc
    .route({
      method: 'POST',
      path: '/maps/v0/maps',
      description:
        '<p>Creates a map resource in your Amazon Web Services account, which provides map tiles of different styles sourced from global location data providers.</p> <note> <p>If your application is tracking or routing assets you use in your business, such as delivery vehicles or employees, you must not use Esri as your geolocation provider. See section 82 of the <a href="http://aws.amazon.com/service-terms">Amazon Web Services service terms</a> for more details.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      type({
        Configuration: type({
          'Style?': type(MapStyleSchema).and(
            type('unknown').describe(
              '<p>Specifies the map style selected from an available data provider.</p> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/esri.html">Esri map styles</a>:</p> <ul> <li> <p> <code>VectorEsriDarkGrayCanvas</code> – The Esri Dark Gray Canvas map style. A vector basemap with a dark gray, neutral background with minimal colors, labels, and features that\'s designed to draw attention to your thematic content. </p> </li> <li> <p> <code>RasterEsriImagery</code> – The Esri Imagery map style. A raster basemap that provides one meter or better satellite and aerial imagery in many parts of the world and lower resolution satellite imagery worldwide. </p> </li> <li> <p> <code>VectorEsriLightGrayCanvas</code> – The Esri Light Gray Canvas map style, which provides a detailed vector basemap with a light gray, neutral background style with minimal colors, labels, and features that\'s designed to draw attention to your thematic content. </p> </li> <li> <p> <code>VectorEsriTopographic</code> – The Esri Light map style, which provides a detailed vector basemap with a classic Esri map style.</p> </li> <li> <p> <code>VectorEsriStreets</code> – The Esri World Streets map style, which provides a detailed vector basemap for the world symbolized with a classic Esri street map style. The vector tile layer is similar in content and style to the World Street Map raster map.</p> </li> <li> <p> <code>VectorEsriNavigation</code> – The Esri World Navigation map style, which provides a detailed basemap for the world symbolized with a custom navigation map style that\'s designed for use during the day in mobile devices.</p> </li> </ul> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/HERE.html">HERE Technologies map styles</a>:</p> <ul> <li> <p> <code>VectorHereContrast</code> – The HERE Contrast (Berlin) map style is a high contrast detailed base map of the world that blends 3D and 2D rendering.</p> <note> <p>The <code>VectorHereContrast</code> style has been renamed from <code>VectorHereBerlin</code>. <code>VectorHereBerlin</code> has been deprecated, but will continue to work in applications that use it.</p> </note> </li> <li> <p> <code>VectorHereExplore</code> – A default HERE map style containing a neutral, global map and its features including roads, buildings, landmarks, and water features. It also now includes a fully designed map of Japan.</p> </li> <li> <p> <code>VectorHereExploreTruck</code> – A global map containing truck restrictions and attributes (e.g. width / height / HAZMAT) symbolized with highlighted segments and icons on top of HERE Explore to support use cases within transport and logistics.</p> </li> <li> <p> <code>RasterHereExploreSatellite</code> – A global map containing high resolution satellite imagery.</p> </li> <li> <p> <code>HybridHereExploreSatellite</code> – A global map displaying the road network, street names, and city labels over satellite imagery. This style will automatically retrieve both raster and vector tiles, and your charges will be based on total tiles retrieved.</p> <note> <p>Hybrid styles use both vector and raster tiles when rendering the map that you see. This means that more tiles are retrieved than when using either vector or raster tiles alone. Your charges will include all tiles retrieved.</p> </note> </li> </ul> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps map styles</a>:</p> <ul> <li> <p> <code>VectorGrabStandardLight</code> – The Grab Standard Light map style provides a basemap with detailed land use coloring, area names, roads, landmarks, and points of interest covering Southeast Asia.</p> </li> <li> <p> <code>VectorGrabStandardDark</code> – The Grab Standard Dark map style provides a dark variation of the standard basemap covering Southeast Asia.</p> </li> </ul> <note> <p>Grab provides maps only for countries in Southeast Asia, and is only available in the Asia Pacific (Singapore) Region (<code>ap-southeast-1</code>). For more information, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html#grab-coverage-area">GrabMaps countries and area covered</a>.</p> </note> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/open-data.html">Open Data map styles</a>:</p> <ul> <li> <p> <code>VectorOpenDataStandardLight</code> – The Open Data Standard Light map style provides a detailed basemap for the world suitable for website and mobile application use. The map includes highways major roads, minor roads, railways, water features, cities, parks, landmarks, building footprints, and administrative boundaries.</p> </li> <li> <p> <code>VectorOpenDataStandardDark</code> – Open Data Standard Dark is a dark-themed map style that provides a detailed basemap for the world suitable for website and mobile application use. The map includes highways major roads, minor roads, railways, water features, cities, parks, landmarks, building footprints, and administrative boundaries.</p> </li> <li> <p> <code>VectorOpenDataVisualizationLight</code> – The Open Data Visualization Light map style is a light-themed style with muted colors and fewer features that aids in understanding overlaid data.</p> </li> <li> <p> <code>VectorOpenDataVisualizationDark</code> – The Open Data Visualization Dark map style is a dark-themed style with muted colors and fewer features that aids in understanding overlaid data.</p> </li> </ul>',
            ),
          ),
        }).describe('Specifies the map tile style selected from an available provider.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('An optional description for the map resource.'),
        MapName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            '<p>The name for the map resource.</p> <p>Requirements:</p> <ul> <li> <p>Must contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_). </p> </li> <li> <p>Must be a unique map resource name. </p> </li> <li> <p>No spaces allowed. For example, <code>ExampleMap</code>.</p> </li> </ul>',
          ),
        'PricingPlan?': type(
          "'RequestBasedUsage' | 'MobileAssetTracking' | 'MobileAssetManagement'",
        ).describe(
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
        ),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          '<p>Applies one or more tags to the map resource. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
        ),
      }),
    )
    .output(CreateMapResponseSchema),
  postPlacesV0Indexes: oc
    .route({
      method: 'POST',
      path: '/places/v0/indexes',
      description:
        '<p>Creates a place index resource in your Amazon Web Services account. Use a place index resource to geocode addresses and other text queries by using the <code>SearchPlaceIndexForText</code> operation, and reverse geocode coordinates by using the <code>SearchPlaceIndexForPosition</code> operation, and enable autosuggestions by using the <code>SearchPlaceIndexForSuggestions</code> operation.</p> <note> <p>If your application is tracking or routing assets you use in your business, such as delivery vehicles or employees, you must not use Esri as your geolocation provider. See section 82 of the <a href="http://aws.amazon.com/service-terms">Amazon Web Services service terms</a> for more details.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      type({
        DataSource: type('string').describe(
          '<p>Specifies the geospatial data provider for the new place index.</p> <note> <p>This field is case-sensitive. Enter the valid values as shown. For example, entering <code>HERE</code> returns an error.</p> </note> <p>Valid values include:</p> <ul> <li> <p> <code>Esri</code> – For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/esri.html">Esri</a>\'s coverage in your region of interest, see <a href="https://developers.arcgis.com/rest/geocode/api-reference/geocode-coverage.htm">Esri details on geocoding coverage</a>.</p> </li> <li> <p> <code>Grab</code> – Grab provides place index functionality for Southeast Asia. For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps</a>\' coverage, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html#grab-coverage-area">GrabMaps countries and areas covered</a>.</p> </li> <li> <p> <code>Here</code> – For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/HERE.html">HERE Technologies</a>\' coverage in your region of interest, see <a href="https://developer.here.com/documentation/geocoder/dev_guide/topics/coverage-geocoder.html">HERE details on goecoding coverage</a>.</p> <important> <p>If you specify HERE Technologies (<code>Here</code>) as the data provider, you may not <a href="https://docs.aws.amazon.com/location-places/latest/APIReference/API_DataSourceConfiguration.html">store results</a> for locations in Japan. For more information, see the <a href="http://aws.amazon.com/service-terms/">Amazon Web Services Service Terms</a> for Amazon Location Service.</p> </important> </li> </ul> <p>For additional information , see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Data providers</a> on the <i>Amazon Location Service Developer Guide</i>.</p>',
        ),
        'DataSourceConfiguration?': type({
          'IntendedUse?': type(IntendedUseSchema).and(
            type('unknown').describe(
              "<p>Specifies how the results of an operation will be stored by the caller. </p> <p>Valid values include:</p> <ul> <li> <p> <code>SingleUse</code> specifies that the results won't be stored. </p> </li> <li> <p> <code>Storage</code> specifies that the result can be cached or stored in a database.</p> </li> </ul> <p>Default value: <code>SingleUse</code> </p>",
            ),
          ),
        }).describe(
          '<p>Specifies the data storage option chosen for requesting Places.</p> <important> <p>When using Amazon Location Places:</p> <ul> <li> <p>If using HERE Technologies as a data provider, you can\'t store results for locations in Japan by setting <code>IntendedUse</code> to <code>Storage</code>. parameter.</p> </li> <li> <p>Under the <code>MobileAssetTracking</code> or <code>MobilAssetManagement</code> pricing plan, you can\'t store results from your place index resources by setting <code>IntendedUse</code> to <code>Storage</code>. This returns a validation exception error.</p> </li> </ul> <p>For more information, see the <a href="https://aws.amazon.com/service-terms/">AWS Service Terms</a> for Amazon Location Service.</p> </important>',
        ),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('The optional description for the place index resource.'),
        IndexName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            '<p>The name of the place index resource. </p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_).</p> </li> <li> <p>Must be a unique place index resource name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExamplePlaceIndex</code>.</p> </li> </ul>',
          ),
        'PricingPlan?': type(
          "'RequestBasedUsage' | 'MobileAssetTracking' | 'MobileAssetManagement'",
        ).describe(
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
        ),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          '<p>Applies one or more tags to the place index resource. A tag is a key-value pair that helps you manage, identify, search, and filter your resources.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource.</p> </li> <li> <p>Each tag key must be unique and must have exactly one associated value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8.</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @</p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
        ),
      }),
    )
    .output(CreatePlaceIndexResponseSchema),
  postRoutesV0Calculators: oc
    .route({
      method: 'POST',
      path: '/routes/v0/calculators',
      description:
        '<p>Creates a route calculator resource in your Amazon Web Services account.</p> <p>You can send requests to a route calculator resource to estimate travel time, distance, and get directions. A route calculator sources traffic and road network data from your chosen data provider.</p> <note> <p>If your application is tracking or routing assets you use in your business, such as delivery vehicles or employees, you must not use Esri as your geolocation provider. See section 82 of the <a href="http://aws.amazon.com/service-terms">Amazon Web Services service terms</a> for more details.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      type({
        CalculatorName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            '<p>The name of the route calculator resource. </p> <p>Requirements:</p> <ul> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9) , hyphens (-), periods (.), and underscores (_).</p> </li> <li> <p>Must be a unique Route calculator resource name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleRouteCalculator</code>.</p> </li> </ul>',
          ),
        DataSource: type('string').describe(
          '<p>Specifies the data provider of traffic and road network data.</p> <note> <p>This field is case-sensitive. Enter the valid values as shown. For example, entering <code>HERE</code> returns an error.</p> </note> <p>Valid values include:</p> <ul> <li> <p> <code>Esri</code> – For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/esri.html">Esri</a>\'s coverage in your region of interest, see <a href="https://doc.arcgis.com/en/arcgis-online/reference/network-coverage.htm">Esri details on street networks and traffic coverage</a>.</p> <p>Route calculators that use Esri as a data source only calculate routes that are shorter than 400 km.</p> </li> <li> <p> <code>Grab</code> – Grab provides routing functionality for Southeast Asia. For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps</a>\' coverage, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html#grab-coverage-area">GrabMaps countries and areas covered</a>.</p> </li> <li> <p> <code>Here</code> – For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/HERE.html">HERE Technologies</a>\' coverage in your region of interest, see <a href="https://developer.here.com/documentation/routing-api/dev_guide/topics/coverage/car-routing.html">HERE car routing coverage</a> and <a href="https://developer.here.com/documentation/routing-api/dev_guide/topics/coverage/truck-routing.html">HERE truck routing coverage</a>.</p> </li> </ul> <p>For additional information , see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Data providers</a> on the <i>Amazon Location Service Developer Guide</i>.</p>',
        ),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('The optional description for the route calculator resource.'),
        'PricingPlan?': type(
          "'RequestBasedUsage' | 'MobileAssetTracking' | 'MobileAssetManagement'",
        ).describe(
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
        ),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          '<p>Applies one or more tags to the route calculator resource. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <ul> <li> <p>For example: { <code>"tag1" : "value1"</code>, <code>"tag2" : "value2"</code>}</p> </li> </ul> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
        ),
      }),
    )
    .output(CreateRouteCalculatorResponseSchema),
  postTrackingV0Trackers: oc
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
    .output(CreateTrackerResponseSchema),
  getGeofencingV0CollectionsCollectionName: oc
    .route({
      method: 'GET',
      path: '/geofencing/v0/collections/{CollectionName}',
      description: 'Retrieves the geofence collection details.',
      successDescription: 'Success',
    })
    .input(
      type({
        CollectionName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    )
    .output(DescribeGeofenceCollectionResponseSchema),
  deleteGeofencingV0CollectionsCollectionName: oc
    .route({
      method: 'DELETE',
      path: '/geofencing/v0/collections/{CollectionName}',
      description:
        '<p>Deletes a geofence collection from your Amazon Web Services account.</p> <note> <p>This operation deletes the resource permanently. If the geofence collection is the target of a tracker resource, the devices will no longer be monitored.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      type({
        CollectionName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    )
    .output(DeleteGeofenceCollectionResponseSchema),
  patchGeofencingV0CollectionsCollectionName: oc
    .route({
      method: 'PATCH',
      path: '/geofencing/v0/collections/{CollectionName}',
      description: 'Updates the specified properties of a given geofence collection.',
      successDescription: 'Success',
    })
    .input(
      type({
        CollectionName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Updates the description for the geofence collection.'),
        'PricingPlan?': type(
          "'RequestBasedUsage' | 'MobileAssetTracking' | 'MobileAssetManagement'",
        ).describe(
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
        ),
        'PricingPlanDataSource?': type('string').describe('This parameter is no longer used.'),
      }),
    )
    .output(UpdateGeofenceCollectionResponseSchema),
  getMetadataV0KeysKeyName: oc
    .route({
      method: 'GET',
      path: '/metadata/v0/keys/{KeyName}',
      description:
        '<p>Retrieves the API key resource details.</p> <important> <p>The API keys feature is in preview. We may add, change, or remove features before announcing general availability. For more information, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/using-apikeys.html">Using API keys</a>.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      type({
        KeyName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    )
    .output(DescribeKeyResponseSchema),
  deleteMetadataV0KeysKeyName: oc
    .route({
      method: 'DELETE',
      path: '/metadata/v0/keys/{KeyName}',
      description:
        'Deletes the specified API key. The API key must have been deactivated more than 90 days previously.',
      successDescription: 'Success',
    })
    .input(
      type({
        KeyName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    )
    .output(DeleteKeyResponseSchema),
  patchMetadataV0KeysKeyName: oc
    .route({
      method: 'PATCH',
      path: '/metadata/v0/keys/{KeyName}',
      description:
        '<p>Updates the specified properties of a given API key resource.</p> <important> <p>The API keys feature is in preview. We may add, change, or remove features before announcing general availability. For more information, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/using-apikeys.html">Using API keys</a>.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      type({
        KeyName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Updates the description for the API key resource.'),
        'ExpireTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Updates the timestamp for when the API key resource will expire in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
        ),
        'ForceUpdate?': type('boolean').describe(
          '<p>The boolean flag to be included for updating <code>ExpireTime</code> or <code>Restrictions</code> details.</p> <p>Must be set to <code>true</code> to update an API key resource that has been used in the past 7 days.</p> <p> <code>False</code> if force update is not preferred</p> <p>Default value: <code>False</code> </p>',
        ),
        'NoExpiry?': type('boolean').describe(
          'Whether the API key should expire. Set to <code>true</code> to set the API key to have no expiration time.',
        ),
        'Restrictions?': type({
          'AllowActions?': type(ApiKeyRestrictionsAllowActionsListSchema).and(
            type('unknown').describe(
              '<p>A list of allowed actions that an API key resource grants permissions to perform</p> <note> <p>Currently, the only valid action is <code>geo:GetMap*</code> as an input to the list. For example, <code>["geo:GetMap*"]</code> is valid but <code>["geo:GetMapTile"]</code> is not.</p> </note>',
            ),
          ),
          'AllowReferers?': type(ApiKeyRestrictionsAllowReferersListSchema).and(
            type('unknown').describe(
              '<p>An optional list of allowed HTTP referers for which requests must originate from. Requests using this API key from other domains will not be allowed.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9) or any symbols in this list <code>$\\-._+!*`(),;/?:@=&amp;</code> </p> </li> <li> <p>May contain a percent (%) if followed by 2 hexadecimal digits (A-F, a-f, 0-9); this is used for URL encoding purposes.</p> </li> <li> <p>May contain wildcard characters question mark (?) and asterisk (*).</p> <p>Question mark (?) will replace any single character (including hexadecimal digits).</p> <p>Asterisk (*) will replace any multiple characters (including multiple hexadecimal digits).</p> </li> <li> <p>No spaces allowed. For example, <code>https://example.com</code>.</p> </li> </ul>',
            ),
          ),
          'AllowResources?': type(ApiKeyRestrictionsAllowResourcesListSchema).and(
            type('unknown').describe(
              '<p>A list of allowed resource ARNs that a API key bearer can perform actions on</p> <p>For more information about ARN format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p> <note> <p>In this preview, you can allow only map resources.</p> </note> <p>Requirements:</p> <ul> <li> <p>Must be prefixed with <code>arn</code>.</p> </li> <li> <p> <code>partition</code> and <code>service</code> must not be empty and should begin with only alphanumeric characters (A–Z, a–z, 0–9) and contain only alphanumeric numbers, hyphens (-) and periods (.).</p> </li> <li> <p> <code>region</code> and <code>account-id</code> can be empty or should begin with only alphanumeric characters (A–Z, a–z, 0–9) and contain only alphanumeric numbers, hyphens (-) and periods (.).</p> </li> <li> <p> <code>resource-id</code> can begin with any character except for forward slash (/) and contain any characters after, including forward slashes to form a path.</p> <p> <code>resource-id</code> can also include wildcard characters, denoted by an asterisk (*).</p> </li> <li> <p> <code>arn</code>, <code>partition</code>, <code>service</code>, <code>region</code>, <code>account-id</code> and <code>resource-id</code> must be delimited by a colon (:).</p> </li> <li> <p>No spaces allowed. For example, <code>arn:aws:geo:region:<i>account-id</i>:map/ExampleMap*</code>.</p> </li> </ul>',
            ),
          ),
        }).describe(
          'API Restrictions on the allowed actions, resources, and referers for an API key resource.',
        ),
      }),
    )
    .output(UpdateKeyResponseSchema),
  getMapsV0MapsMapName: oc
    .route({
      method: 'GET',
      path: '/maps/v0/maps/{MapName}',
      description: 'Retrieves the map resource details.',
      successDescription: 'Success',
    })
    .input(
      type({
        MapName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    )
    .output(DescribeMapResponseSchema),
  deleteMapsV0MapsMapName: oc
    .route({
      method: 'DELETE',
      path: '/maps/v0/maps/{MapName}',
      description:
        '<p>Deletes a map resource from your Amazon Web Services account.</p> <note> <p>This operation deletes the resource permanently. If the map is being used in an application, the map may not render.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      type({
        MapName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    )
    .output(DeleteMapResponseSchema),
  patchMapsV0MapsMapName: oc
    .route({
      method: 'PATCH',
      path: '/maps/v0/maps/{MapName}',
      description: 'Updates the specified properties of a given map resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        MapName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Updates the description for the map resource.'),
        'PricingPlan?': type(
          "'RequestBasedUsage' | 'MobileAssetTracking' | 'MobileAssetManagement'",
        ).describe(
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
        ),
      }),
    )
    .output(UpdateMapResponseSchema),
  getPlacesV0IndexesIndexName: oc
    .route({
      method: 'GET',
      path: '/places/v0/indexes/{IndexName}',
      description: 'Retrieves the place index resource details.',
      successDescription: 'Success',
    })
    .input(
      type({
        IndexName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    )
    .output(DescribePlaceIndexResponseSchema),
  deletePlacesV0IndexesIndexName: oc
    .route({
      method: 'DELETE',
      path: '/places/v0/indexes/{IndexName}',
      description:
        '<p>Deletes a place index resource from your Amazon Web Services account.</p> <note> <p>This operation deletes the resource permanently.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      type({
        IndexName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    )
    .output(DeletePlaceIndexResponseSchema),
  patchPlacesV0IndexesIndexName: oc
    .route({
      method: 'PATCH',
      path: '/places/v0/indexes/{IndexName}',
      description: 'Updates the specified properties of a given place index resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        IndexName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'DataSourceConfiguration?': type({
          'IntendedUse?': type(IntendedUseSchema).and(
            type('unknown').describe(
              "<p>Specifies how the results of an operation will be stored by the caller. </p> <p>Valid values include:</p> <ul> <li> <p> <code>SingleUse</code> specifies that the results won't be stored. </p> </li> <li> <p> <code>Storage</code> specifies that the result can be cached or stored in a database.</p> </li> </ul> <p>Default value: <code>SingleUse</code> </p>",
            ),
          ),
        }).describe(
          '<p>Specifies the data storage option chosen for requesting Places.</p> <important> <p>When using Amazon Location Places:</p> <ul> <li> <p>If using HERE Technologies as a data provider, you can\'t store results for locations in Japan by setting <code>IntendedUse</code> to <code>Storage</code>. parameter.</p> </li> <li> <p>Under the <code>MobileAssetTracking</code> or <code>MobilAssetManagement</code> pricing plan, you can\'t store results from your place index resources by setting <code>IntendedUse</code> to <code>Storage</code>. This returns a validation exception error.</p> </li> </ul> <p>For more information, see the <a href="https://aws.amazon.com/service-terms/">AWS Service Terms</a> for Amazon Location Service.</p> </important>',
        ),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Updates the description for the place index resource.'),
        'PricingPlan?': type(
          "'RequestBasedUsage' | 'MobileAssetTracking' | 'MobileAssetManagement'",
        ).describe(
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
        ),
      }),
    )
    .output(UpdatePlaceIndexResponseSchema),
  getRoutesV0CalculatorsCalculatorName: oc
    .route({
      method: 'GET',
      path: '/routes/v0/calculators/{CalculatorName}',
      description: 'Retrieves the route calculator resource details.',
      successDescription: 'Success',
    })
    .input(
      type({
        CalculatorName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    )
    .output(DescribeRouteCalculatorResponseSchema),
  deleteRoutesV0CalculatorsCalculatorName: oc
    .route({
      method: 'DELETE',
      path: '/routes/v0/calculators/{CalculatorName}',
      description:
        '<p>Deletes a route calculator resource from your Amazon Web Services account.</p> <note> <p>This operation deletes the resource permanently.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      type({
        CalculatorName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    )
    .output(DeleteRouteCalculatorResponseSchema),
  patchRoutesV0CalculatorsCalculatorName: oc
    .route({
      method: 'PATCH',
      path: '/routes/v0/calculators/{CalculatorName}',
      description: 'Updates the specified properties for a given route calculator resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        CalculatorName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Updates the description for the route calculator resource.'),
        'PricingPlan?': type(
          "'RequestBasedUsage' | 'MobileAssetTracking' | 'MobileAssetManagement'",
        ).describe(
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
        ),
      }),
    )
    .output(UpdateRouteCalculatorResponseSchema),
  getTrackingV0TrackersTrackerName: oc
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
    .output(DescribeTrackerResponseSchema),
  deleteTrackingV0TrackersTrackerName: oc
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
    .output(DeleteTrackerResponseSchema),
  patchTrackingV0TrackersTrackerName: oc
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
    .output(UpdateTrackerResponseSchema),
  deleteTrackingV0TrackersTrackerNameConsumersConsumerArn: oc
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
    .output(DisassociateTrackerConsumerResponseSchema),
  getTrackingV0TrackersTrackerNameDevicesDeviceIdPositionsLatest: oc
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
    .output(GetDevicePositionResponseSchema),
  postTrackingV0TrackersTrackerNameDevicesDeviceIdListPositions: oc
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
    .output(GetDevicePositionHistoryResponseSchema),
  getGeofencingV0CollectionsCollectionNameGeofencesGeofenceId: oc
    .route({
      method: 'GET',
      path: '/geofencing/v0/collections/{CollectionName}/geofences/{GeofenceId}',
      description: 'Retrieves the geofence details from a geofence collection.',
      successDescription: 'Success',
    })
    .input(
      type({
        CollectionName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        GeofenceId: type('string')
          .and(/^[-._\p{L}\p{N}]+$/u)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    )
    .output(GetGeofenceResponseSchema),
  putGeofencingV0CollectionsCollectionNameGeofencesGeofenceId: oc
    .route({
      method: 'PUT',
      path: '/geofencing/v0/collections/{CollectionName}/geofences/{GeofenceId}',
      description:
        'Stores a geofence geometry in a given geofence collection, or updates the geometry of an existing geofence if a geofence ID is included in the request. ',
      successDescription: 'Success',
    })
    .input(
      type({
        CollectionName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        GeofenceId: type('string')
          .and(/^[-._\p{L}\p{N}]+$/u)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        Geometry: type({
          'Circle?': type(CircleSchema).and(
            type('unknown').describe(
              'A circle on the earth, as defined by a center point and a radius.',
            ),
          ),
          'Polygon?': type(LinearRingsSchema).and(
            type('unknown').describe(
              '<p>A polygon is a list of linear rings which are each made up of a list of vertices.</p> <p>Each vertex is a 2-dimensional point of the form: <code>[longitude, latitude]</code>. This is represented as an array of doubles of length 2 (so <code>[double, double]</code>).</p> <p>An array of 4 or more vertices, where the first and last vertex are the same (to form a closed boundary), is called a linear ring. The linear ring vertices must be listed in counter-clockwise order around the ring’s interior. The linear ring is represented as an array of vertices, or an array of arrays of doubles (<code>[[double, double], ...]</code>).</p> <p>A geofence consists of a single linear ring. To allow for future expansion, the Polygon parameter takes an array of linear rings, which is represented as an array of arrays of arrays of doubles (<code>[[[double, double], ...], ...]</code>).</p> <p>A linear ring for use in geofences can consist of between 4 and 1,000 vertices.</p>',
            ),
          ),
        }).describe(
          "<p>Contains the geofence geometry details.</p> <p>A geofence geometry is made up of either a polygon or a circle. Can be either a polygon or a circle. Including both will return a validation error.</p> <note> <p>Amazon Location doesn't currently support polygons with holes, multipolygons, polygons that are wound clockwise, or that cross the antimeridian. </p> </note>",
        ),
      }),
    )
    .output(PutGeofenceResponseSchema),
  getMapsV0MapsMapNameGlyphsFontStackFontUnicodeRange: oc
    .route({
      method: 'GET',
      path: '/maps/v0/maps/{MapName}/glyphs/{FontStack}/{FontUnicodeRange}',
      description: 'Retrieves glyphs used to display labels on a map.',
      successDescription: 'Success',
    })
    .input(
      type({
        FontStack: type('string'),
        FontUnicodeRange: type('string').and(/^[0-9]+-[0-9]+\.pbf$/),
        MapName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'key?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      }),
    )
    .output(GetMapGlyphsResponseSchema),
  getMapsV0MapsMapNameSpritesFileName: oc
    .route({
      method: 'GET',
      path: '/maps/v0/maps/{MapName}/sprites/{FileName}',
      description:
        'Retrieves the sprite sheet corresponding to a map resource. The sprite sheet is a PNG image paired with a JSON document describing the offsets of individual icons that will be displayed on a rendered map.',
      successDescription: 'Success',
    })
    .input(
      type({
        FileName: type('string').and(/^sprites(@2x)?\.(png|json)$/),
        MapName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'key?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      }),
    )
    .output(GetMapSpritesResponseSchema),
  getMapsV0MapsMapNameStyleDescriptor: oc
    .route({
      method: 'GET',
      path: '/maps/v0/maps/{MapName}/style-descriptor',
      description:
        '<p>Retrieves the map style descriptor from a map resource. </p> <p>The style descriptor contains speciﬁcations on how features render on a map. For example, what data to display, what order to display the data in, and the style for the data. Style descriptors follow the Mapbox Style Specification.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        MapName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'key?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      }),
    )
    .output(GetMapStyleDescriptorResponseSchema),
  getMapsV0MapsMapNameTilesZXY: oc
    .route({
      method: 'GET',
      path: '/maps/v0/maps/{MapName}/tiles/{Z}/{X}/{Y}',
      description:
        "<p>Retrieves a vector data tile from the map resource. Map tiles are used by clients to render a map. they're addressed using a grid arrangement with an X coordinate, Y coordinate, and Z (zoom) level. </p> <p>The origin (0, 0) is the top left of the map. Increasing the zoom level by 1 doubles both the X and Y dimensions, so a tile containing data for the entire world at (0/0/0) will be split into 4 tiles at zoom 1 (1/0/0, 1/0/1, 1/1/0, 1/1/1).</p>",
      successDescription: 'Success',
    })
    .input(
      type({
        MapName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        X: type('string').and(/\d+/),
        Y: type('string').and(/\d+/),
        Z: type('string').and(/\d+/),
        'key?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      }),
    )
    .output(GetMapTileResponseSchema),
  getPlacesV0IndexesIndexNamePlacesPlaceId: oc
    .route({
      method: 'GET',
      path: '/places/v0/indexes/{IndexName}/places/{PlaceId}',
      description:
        '<p>Finds a place by its unique ID. A <code>PlaceId</code> is returned by other search operations.</p> <note> <p>A PlaceId is valid only if all of the following are the same in the original search request and the call to <code>GetPlace</code>.</p> <ul> <li> <p>Customer Amazon Web Services account</p> </li> <li> <p>Amazon Web Services Region</p> </li> <li> <p>Data provider specified in the place index resource</p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(
      type({
        IndexName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        PlaceId: type('string'),
        'language?': type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters')),
      }),
    )
    .output(GetPlaceResponseSchema),
  postTrackingV0TrackersTrackerNameListPositions: oc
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
    .output(ListDevicePositionsResponseSchema),
  postGeofencingV0ListCollections: oc
    .route({
      method: 'POST',
      path: '/geofencing/v0/list-collections',
      description: 'Lists geofence collections in your Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
    .output(ListGeofenceCollectionsResponseSchema),
  postGeofencingV0CollectionsCollectionNameListGeofences: oc
    .route({
      method: 'POST',
      path: '/geofencing/v0/collections/{CollectionName}/list-geofences',
      description: 'Lists geofences stored in a given geofence collection.',
      successDescription: 'Success',
    })
    .input(
      type({
        CollectionName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(ListGeofencesResponseSchema),
  postMetadataV0ListKeys: oc
    .route({
      method: 'POST',
      path: '/metadata/v0/list-keys',
      description:
        '<p>Lists API key resources in your Amazon Web Services account.</p> <important> <p>The API keys feature is in preview. We may add, change, or remove features before announcing general availability. For more information, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/using-apikeys.html">Using API keys</a>.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      type({
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
        'Filter?': type({
          'KeyStatus?': type(StatusSchema).and(
            type('unknown').describe(
              'Filter on <code>Active</code> or <code>Expired</code> API keys.',
            ),
          ),
        }).describe('Options for filtering API keys.'),
      }),
    )
    .output(ListKeysResponseSchema),
  postMapsV0ListMaps: oc
    .route({
      method: 'POST',
      path: '/maps/v0/list-maps',
      description: 'Lists map resources in your Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
    .output(ListMapsResponseSchema),
  postPlacesV0ListIndexes: oc
    .route({
      method: 'POST',
      path: '/places/v0/list-indexes',
      description: 'Lists place index resources in your Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
    .output(ListPlaceIndexesResponseSchema),
  postRoutesV0ListCalculators: oc
    .route({
      method: 'POST',
      path: '/routes/v0/list-calculators',
      description: 'Lists route calculator resources in your Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
    .output(ListRouteCalculatorsResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{ResourceArn}',
      description:
        'Returns a list of tags that are applied to the specified Amazon Location resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        ResourceArn: type('string')
          .and(/^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:([^\/].*)?$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      }),
    )
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{ResourceArn}',
      description:
        "<p>Assigns one or more tags (key-value pairs) to the specified Amazon Location Service resource.</p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions, by granting a user permission to access or change only resources with certain tag values.</p> <p>You can use the <code>TagResource</code> operation with an Amazon Location Service resource that already has tags. If you specify a new tag key for the resource, this tag is appended to the tags already associated with the resource. If you specify a tag key that's already associated with the resource, the new tag value that you specify replaces the previous value for that tag. </p> <p>You can associate up to 50 tags with a resource.</p>",
      successDescription: 'Success',
    })
    .input(
      type({
        ResourceArn: type('string')
          .and(/^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:([^\/].*)?$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
        Tags: type({ '[string]': TagValueSchema }).describe(
          '<p>Applies one or more tags to specific resource. A tag is a key-value pair that helps you manage, identify, search, and filter your resources.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource.</p> </li> <li> <p>Each tag key must be unique and must have exactly one associated value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8.</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @</p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
        ),
      }),
    )
    .output(TagResourceResponseSchema),
  postTrackingV0TrackersTrackerNameListConsumers: oc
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
    .output(ListTrackerConsumersResponseSchema),
  postTrackingV0ListTrackers: oc
    .route({
      method: 'POST',
      path: '/tracking/v0/list-trackers',
      description: 'Lists tracker resources in your Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
    .output(ListTrackersResponseSchema),
  postPlacesV0IndexesIndexNameSearchPosition: oc
    .route({
      method: 'POST',
      path: '/places/v0/indexes/{IndexName}/search/position',
      description:
        'Reverse geocodes a given coordinate and returns a legible address. Allows you to search for Places or points of interest near a given position.',
      successDescription: 'Success',
    })
    .input(
      type({
        IndexName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'Language?': type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
          .describe(
            '<p>The preferred language used to return results. The value must be a valid <a href="https://tools.ietf.org/search/bcp47">BCP 47</a> language tag, for example, <code>en</code> for English.</p> <p>This setting affects the languages used in the results, but not the results themselves. If no language is specified, or not supported for a particular result, the partner automatically chooses a language for the result.</p> <p>For an example, we\'ll use the Greek language. You search for a location around Athens, Greece, with the <code>language</code> parameter set to <code>en</code>. The <code>city</code> in the results will most likely be returned as <code>Athens</code>.</p> <p>If you set the <code>language</code> parameter to <code>el</code>, for Greek, then the <code>city</code> in the results will more likely be returned as <code>Αθήνα</code>.</p> <p>If the data provider does not have a value for Greek, the result will be in a language that the provider does support.</p>',
          ),
        'MaxResults?': type('number.integer >= 1 & number.integer <= 50').describe(
          '<p>An optional parameter. The maximum number of results returned per request.</p> <p>Default value: <code>50</code> </p>',
        ),
        Position: type(type(DoubleSchema).array())
          .and(type('unknown[] == 2'))
          .describe(
            '<p>Specifies the longitude and latitude of the position to query.</p> <p> This parameter must contain a pair of numbers. The first number represents the X coordinate, or longitude; the second number represents the Y coordinate, or latitude.</p> <p>For example, <code>[-123.1174, 49.2847]</code> represents a position with longitude <code>-123.1174</code> and latitude <code>49.2847</code>.</p>',
          ),
      }),
    )
    .output(SearchPlaceIndexForPositionResponseSchema),
  postPlacesV0IndexesIndexNameSearchSuggestions: oc
    .route({
      method: 'POST',
      path: '/places/v0/indexes/{IndexName}/search/suggestions',
      description:
        '<p>Generates suggestions for addresses and points of interest based on partial or misspelled free-form text. This operation is also known as autocomplete, autosuggest, or fuzzy matching.</p> <p>Optional parameters let you narrow your search results by bounding box or country, or bias your search toward a specific position on the globe.</p> <note> <p>You can search for suggested place names near a specified position by using <code>BiasPosition</code>, or filter results within a bounding box by using <code>FilterBBox</code>. These parameters are mutually exclusive; using both <code>BiasPosition</code> and <code>FilterBBox</code> in the same command returns an error.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      type({
        IndexName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'BiasPosition?': type(type(DoubleSchema).array())
          .and(type('unknown[] == 2'))
          .describe(
            '<p>An optional parameter that indicates a preference for place suggestions that are closer to a specified position.</p> <p> If provided, this parameter must contain a pair of numbers. The first number represents the X coordinate, or longitude; the second number represents the Y coordinate, or latitude.</p> <p>For example, <code>[-123.1174, 49.2847]</code> represents the position with longitude <code>-123.1174</code> and latitude <code>49.2847</code>.</p> <note> <p> <code>BiasPosition</code> and <code>FilterBBox</code> are mutually exclusive. Specifying both options results in an error. </p> </note>',
          ),
        'FilterBBox?': type(type(DoubleSchema).array())
          .and(type('unknown[] == 4'))
          .describe(
            '<p>An optional parameter that limits the search results by returning only suggestions within a specified bounding box.</p> <p> If provided, this parameter must contain a total of four consecutive numbers in two pairs. The first pair of numbers represents the X and Y coordinates (longitude and latitude, respectively) of the southwest corner of the bounding box; the second pair of numbers represents the X and Y coordinates (longitude and latitude, respectively) of the northeast corner of the bounding box.</p> <p>For example, <code>[-12.7935, -37.4835, -12.0684, -36.9542]</code> represents a bounding box where the southwest corner has longitude <code>-12.7935</code> and latitude <code>-37.4835</code>, and the northeast corner has longitude <code>-12.0684</code> and latitude <code>-36.9542</code>.</p> <note> <p> <code>FilterBBox</code> and <code>BiasPosition</code> are mutually exclusive. Specifying both options results in an error. </p> </note>',
          ),
        'FilterCountries?': type(type(CountryCodeSchema).array())
          .and(type('1 <= unknown[] <= 100'))
          .describe(
            '<p>An optional parameter that limits the search results by returning only suggestions within the provided list of countries.</p> <ul> <li> <p>Use the <a href="https://www.iso.org/iso-3166-country-codes.html">ISO 3166</a> 3-digit country code. For example, Australia uses three upper-case characters: <code>AUS</code>.</p> </li> </ul>',
          ),
        'Language?': type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
          .describe(
            '<p>The preferred language used to return results. The value must be a valid <a href="https://tools.ietf.org/search/bcp47">BCP 47</a> language tag, for example, <code>en</code> for English.</p> <p>This setting affects the languages used in the results. If no language is specified, or not supported for a particular result, the partner automatically chooses a language for the result.</p> <p>For an example, we\'ll use the Greek language. You search for <code>Athens, Gr</code> to get suggestions with the <code>language</code> parameter set to <code>en</code>. The results found will most likely be returned as <code>Athens, Greece</code>.</p> <p>If you set the <code>language</code> parameter to <code>el</code>, for Greek, then the result found will more likely be returned as <code>Αθήνα, Ελλάδα</code>.</p> <p>If the data provider does not have a value for Greek, the result will be in a language that the provider does support.</p>',
          ),
        'MaxResults?': type('number.integer >= 1 & number.integer <= 15').describe(
          '<p>An optional parameter. The maximum number of results returned per request. </p> <p>The default: <code>5</code> </p>',
        ),
        Text: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe(
            'The free-form partial text to use to generate place suggestions. For example, <code>eiffel tow</code>.',
          ),
      }),
    )
    .output(SearchPlaceIndexForSuggestionsResponseSchema),
  postPlacesV0IndexesIndexNameSearchText: oc
    .route({
      method: 'POST',
      path: '/places/v0/indexes/{IndexName}/search/text',
      description:
        '<p>Geocodes free-form text, such as an address, name, city, or region to allow you to search for Places or points of interest. </p> <p>Optional parameters let you narrow your search results by bounding box or country, or bias your search toward a specific position on the globe.</p> <note> <p>You can search for places near a given position using <code>BiasPosition</code>, or filter results within a bounding box using <code>FilterBBox</code>. Providing both parameters simultaneously returns an error.</p> </note> <p>Search results are returned in order of highest to lowest relevance.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        IndexName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'BiasPosition?': type(type(DoubleSchema).array())
          .and(type('unknown[] == 2'))
          .describe(
            '<p>An optional parameter that indicates a preference for places that are closer to a specified position.</p> <p> If provided, this parameter must contain a pair of numbers. The first number represents the X coordinate, or longitude; the second number represents the Y coordinate, or latitude.</p> <p>For example, <code>[-123.1174, 49.2847]</code> represents the position with longitude <code>-123.1174</code> and latitude <code>49.2847</code>.</p> <note> <p> <code>BiasPosition</code> and <code>FilterBBox</code> are mutually exclusive. Specifying both options results in an error. </p> </note>',
          ),
        'FilterBBox?': type(type(DoubleSchema).array())
          .and(type('unknown[] == 4'))
          .describe(
            '<p>An optional parameter that limits the search results by returning only places that are within the provided bounding box.</p> <p> If provided, this parameter must contain a total of four consecutive numbers in two pairs. The first pair of numbers represents the X and Y coordinates (longitude and latitude, respectively) of the southwest corner of the bounding box; the second pair of numbers represents the X and Y coordinates (longitude and latitude, respectively) of the northeast corner of the bounding box.</p> <p>For example, <code>[-12.7935, -37.4835, -12.0684, -36.9542]</code> represents a bounding box where the southwest corner has longitude <code>-12.7935</code> and latitude <code>-37.4835</code>, and the northeast corner has longitude <code>-12.0684</code> and latitude <code>-36.9542</code>.</p> <note> <p> <code>FilterBBox</code> and <code>BiasPosition</code> are mutually exclusive. Specifying both options results in an error. </p> </note>',
          ),
        'FilterCountries?': type(type(CountryCodeSchema).array())
          .and(type('1 <= unknown[] <= 100'))
          .describe(
            '<p>An optional parameter that limits the search results by returning only places that are in a specified list of countries.</p> <ul> <li> <p>Valid values include <a href="https://www.iso.org/iso-3166-country-codes.html">ISO 3166</a> 3-digit country codes. For example, Australia uses three upper-case characters: <code>AUS</code>.</p> </li> </ul>',
          ),
        'Language?': type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
          .describe(
            '<p>The preferred language used to return results. The value must be a valid <a href="https://tools.ietf.org/search/bcp47">BCP 47</a> language tag, for example, <code>en</code> for English.</p> <p>This setting affects the languages used in the results, but not the results themselves. If no language is specified, or not supported for a particular result, the partner automatically chooses a language for the result.</p> <p>For an example, we\'ll use the Greek language. You search for <code>Athens, Greece</code>, with the <code>language</code> parameter set to <code>en</code>. The result found will most likely be returned as <code>Athens</code>.</p> <p>If you set the <code>language</code> parameter to <code>el</code>, for Greek, then the result found will more likely be returned as <code>Αθήνα</code>.</p> <p>If the data provider does not have a value for Greek, the result will be in a language that the provider does support.</p>',
          ),
        'MaxResults?': type('number.integer >= 1 & number.integer <= 50').describe(
          '<p>An optional parameter. The maximum number of results returned per request. </p> <p>The default: <code>50</code> </p>',
        ),
        Text: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe(
            'The address, name, city, or region to be used in the search in free-form text format. For example, <code>123 Any Street</code>.',
          ),
      }),
    )
    .output(SearchPlaceIndexForTextResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{ResourceArn}#tagKeys',
      description: 'Removes one or more tags from the specified Amazon Location resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        ResourceArn: type('string')
          .and(/^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:([^\/].*)?$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
        tagKeys: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).array()).and(type('1 <= unknown[] <= 50')),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
}
