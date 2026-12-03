import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BooleanSchema,
  CalculateRouteMatrixResponseSchema,
  CalculateRouteResponseSchema,
  CreateRouteCalculatorResponseSchema,
  DeleteRouteCalculatorResponseSchema,
  DescribeRouteCalculatorResponseSchema,
  DoubleSchema,
  ListRouteCalculatorsResponseSchema,
  PositionSchema,
  TagValueSchema,
  TruckDimensionsSchema,
  TruckWeightSchema,
  UpdateRouteCalculatorResponseSchema,
} from '../components'

export const postRoutesV0CalculatorsCalculatorNameCalculateRoute = os
  .route({
    method: 'POST',
    path: '/routes/v0/calculators/{CalculatorName}/calculate/route',
    description:
      '<p> <a href="https://docs.aws.amazon.com/location/latest/developerguide/calculate-route.html">Calculates a route</a> given the following required parameters: <code>DeparturePosition</code> and <code>DestinationPosition</code>. Requires that you first <a href="https://docs.aws.amazon.com/location-routes/latest/APIReference/API_CreateRouteCalculator.html">create a route calculator resource</a>.</p> <p>By default, a request that doesn\'t specify a departure time uses the best time of day to travel with the best traffic conditions when calculating the route.</p> <p>Additional options include:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/location/latest/developerguide/departure-time.html">Specifying a departure time</a> using either <code>DepartureTime</code> or <code>DepartNow</code>. This calculates a route based on predictive traffic data at the given time. </p> <note> <p>You can\'t specify both <code>DepartureTime</code> and <code>DepartNow</code> in a single request. Specifying both parameters returns a validation error.</p> </note> </li> <li> <p> <a href="https://docs.aws.amazon.com/location/latest/developerguide/travel-mode.html">Specifying a travel mode</a> using TravelMode sets the transportation mode used to calculate the routes. This also lets you specify additional route preferences in <code>CarModeOptions</code> if traveling by <code>Car</code>, or <code>TruckModeOptions</code> if traveling by <code>Truck</code>.</p> <note> <p>If you specify <code>walking</code> for the travel mode and your data provider is Esri, the start and destination must be within 40km.</p> </note> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CalculatorName: v.pipe(
        v.string(),
        v.regex(/^[-._\w]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      CarModeOptions: v.optional(
        v.pipe(
          v.partial(
            v.object({
              AvoidFerries: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Avoids ferries when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
                  ),
                ),
              ]),
              AvoidTolls: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Avoids tolls when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Contains details about additional route preferences for requests that specify <code>TravelMode</code> as <code>Car</code>.',
          ),
        ),
      ),
      DepartNow: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '<p>Sets the time of departure as the current time. Uses the current time to calculate a route. Otherwise, the best time of day to travel with the best traffic conditions is used to calculate the route.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
          ),
        ),
      ),
      DeparturePosition: v.pipe(
        v.pipe(v.array(DoubleSchema), v.length(2)),
        v.description(
          '<p>The start position for the route. Defined in <a href="https://earth-info.nga.mil/index.php?dir=wgs84&amp;action=wgs84">World Geodetic System (WGS 84)</a> format: <code>[longitude, latitude]</code>.</p> <ul> <li> <p>For example, <code>[-123.115, 49.285]</code> </p> </li> </ul> <note> <p>If you specify a departure that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">moves the position to the nearest road</a>. If Esri is the provider for your route calculator, specifying a route that is longer than 400 km returns a <code>400 RoutesValidationException</code> error.</p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
        ),
      ),
      DepartureTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            '<p>Specifies the desired time of departure. Uses the given time to calculate the route. Otherwise, the best time of day to travel with the best traffic conditions is used to calculate the route.</p> <note> <p>Setting a departure time in the past returns a <code>400 ValidationException</code> error.</p> </note> <ul> <li> <p>In <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. For example, <code>2020–07-2T12:15:20.000Z+01:00</code> </p> </li> </ul>',
          ),
        ),
      ),
      DestinationPosition: v.pipe(
        v.pipe(v.array(DoubleSchema), v.length(2)),
        v.description(
          '<p>The finish position for the route. Defined in <a href="https://earth-info.nga.mil/index.php?dir=wgs84&amp;action=wgs84">World Geodetic System (WGS 84)</a> format: <code>[longitude, latitude]</code>.</p> <ul> <li> <p> For example, <code>[-122.339, 47.615]</code> </p> </li> </ul> <note> <p>If you specify a destination that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">moves the position to the nearest road</a>. </p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
        ),
      ),
      DistanceUnit: v.optional(
        v.pipe(
          v.picklist(['Kilometers', 'Miles']),
          v.description(
            '<p>Set the unit system to specify the distance.</p> <p>Default Value: <code>Kilometers</code> </p>',
          ),
        ),
      ),
      IncludeLegGeometry: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '<p>Set to include the geometry details in the result for each path between a pair of positions.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
          ),
        ),
      ),
      TravelMode: v.optional(
        v.pipe(
          v.picklist(['Car', 'Truck', 'Walking', 'Bicycle', 'Motorcycle']),
          v.description(
            '<p>Specifies the mode of transport when calculating a route. Used in estimating the speed of travel and road compatibility. You can choose <code>Car</code>, <code>Truck</code>, <code>Walking</code>, <code>Bicycle</code> or <code>Motorcycle</code> as options for the <code>TravelMode</code>.</p> <note> <p> <code>Bicycle</code> and <code>Motorcycle</code> are only valid when using Grab as a data provider, and only within Southeast Asia.</p> <p> <code>Truck</code> is not available for Grab.</p> <p>For more details on the using Grab for routing, including areas of coverage, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps</a> in the <i>Amazon Location Service Developer Guide</i>.</p> </note> <p>The <code>TravelMode</code> you specify also determines how you specify route preferences: </p> <ul> <li> <p>If traveling by <code>Car</code> use the <code>CarModeOptions</code> parameter.</p> </li> <li> <p>If traveling by <code>Truck</code> use the <code>TruckModeOptions</code> parameter.</p> </li> </ul> <p>Default Value: <code>Car</code> </p>',
          ),
        ),
      ),
      TruckModeOptions: v.optional(
        v.pipe(
          v.partial(
            v.object({
              AvoidFerries: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Avoids ferries when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
                  ),
                ),
              ]),
              AvoidTolls: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Avoids tolls when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
                  ),
                ),
              ]),
              Dimensions: v.intersect([
                TruckDimensionsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "Specifies the truck's dimension specifications including length, height, width, and unit of measurement. Used to avoid roads that can't support the truck's dimensions.",
                  ),
                ),
              ]),
              Weight: v.intersect([
                TruckWeightSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "Specifies the truck's weight specifications including total weight and unit of measurement. Used to avoid roads that can't support the truck's weight.",
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Contains details about additional route preferences for requests that specify <code>TravelMode</code> as <code>Truck</code>.',
          ),
        ),
      ),
      WaypointPositions: v.optional(
        v.pipe(
          v.pipe(v.array(PositionSchema), v.minLength(0), v.maxLength(23)),
          v.description(
            '<p>Specifies an ordered list of up to 23 intermediate positions to include along a route between the departure position and destination position. </p> <ul> <li> <p>For example, from the <code>DeparturePosition</code> <code>[-123.115, 49.285]</code>, the route follows the order that the waypoint positions are given <code>[[-122.757, 49.0021],[-122.349, 47.620]]</code> </p> </li> </ul> <note> <p>If you specify a waypoint position that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">moves the position to the nearest road</a>. </p> <p>Specifying more than 23 waypoints returns a <code>400 ValidationException</code> error.</p> <p>If Esri is the provider for your route calculator, specifying a route that is longer than 400 km returns a <code>400 RoutesValidationException</code> error.</p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
          ),
        ),
      ),
    }),
  )
  .output(CalculateRouteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoutesV0CalculatorsCalculatorNameCalculateRouteMatrix = os
  .route({
    method: 'POST',
    path: '/routes/v0/calculators/{CalculatorName}/calculate/route-matrix',
    description:
      '<p> <a href="https://docs.aws.amazon.com/location/latest/developerguide/calculate-route-matrix.html"> Calculates a route matrix</a> given the following required parameters: <code>DeparturePositions</code> and <code>DestinationPositions</code>. <code>CalculateRouteMatrix</code> calculates routes and returns the travel time and travel distance from each departure position to each destination position in the request. For example, given departure positions A and B, and destination positions X and Y, <code>CalculateRouteMatrix</code> will return time and distance for routes from A to X, A to Y, B to X, and B to Y (in that order). The number of results returned (and routes calculated) will be the number of <code>DeparturePositions</code> times the number of <code>DestinationPositions</code>.</p> <note> <p>Your account is charged for each route calculated, not the number of requests.</p> </note> <p>Requires that you first <a href="https://docs.aws.amazon.com/location-routes/latest/APIReference/API_CreateRouteCalculator.html">create a route calculator resource</a>.</p> <p>By default, a request that doesn\'t specify a departure time uses the best time of day to travel with the best traffic conditions when calculating routes.</p> <p>Additional options include:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/location/latest/developerguide/departure-time.html"> Specifying a departure time</a> using either <code>DepartureTime</code> or <code>DepartNow</code>. This calculates routes based on predictive traffic data at the given time. </p> <note> <p>You can\'t specify both <code>DepartureTime</code> and <code>DepartNow</code> in a single request. Specifying both parameters returns a validation error.</p> </note> </li> <li> <p> <a href="https://docs.aws.amazon.com/location/latest/developerguide/travel-mode.html">Specifying a travel mode</a> using TravelMode sets the transportation mode used to calculate the routes. This also lets you specify additional route preferences in <code>CarModeOptions</code> if traveling by <code>Car</code>, or <code>TruckModeOptions</code> if traveling by <code>Truck</code>.</p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CalculatorName: v.pipe(
        v.string(),
        v.regex(/^[-._\w]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      CarModeOptions: v.optional(
        v.pipe(
          v.partial(
            v.object({
              AvoidFerries: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Avoids ferries when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
                  ),
                ),
              ]),
              AvoidTolls: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Avoids tolls when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Contains details about additional route preferences for requests that specify <code>TravelMode</code> as <code>Car</code>.',
          ),
        ),
      ),
      DepartNow: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "<p>Sets the time of departure as the current time. Uses the current time to calculate the route matrix. You can't set both <code>DepartureTime</code> and <code>DepartNow</code>. If neither is set, the best time of day to travel with the best traffic conditions is used to calculate the route matrix.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>",
          ),
        ),
      ),
      DeparturePositions: v.pipe(
        v.pipe(v.array(PositionSchema), v.minLength(1), v.maxLength(350)),
        v.description(
          '<p>The list of departure (origin) positions for the route matrix. An array of points, each of which is itself a 2-value array defined in <a href="https://earth-info.nga.mil/GandG/wgs84/index.html">WGS 84</a> format: <code>[longitude, latitude]</code>. For example, <code>[-123.115, 49.285]</code>.</p> <important> <p>Depending on the data provider selected in the route calculator resource there may be additional restrictions on the inputs you can choose. See <a href="https://docs.aws.amazon.com/location/latest/developerguide/calculate-route-matrix.html#matrix-routing-position-limits"> Position restrictions</a> in the <i>Amazon Location Service Developer Guide</i>.</p> </important> <note> <p>For route calculators that use Esri as the data provider, if you specify a departure that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html"> moves the position to the nearest road</a>. The snapped value is available in the result in <code>SnappedDeparturePositions</code>.</p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
        ),
      ),
      DepartureTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            '<p>Specifies the desired time of departure. Uses the given time to calculate the route matrix. You can\'t set both <code>DepartureTime</code> and <code>DepartNow</code>. If neither is set, the best time of day to travel with the best traffic conditions is used to calculate the route matrix.</p> <note> <p>Setting a departure time in the past returns a <code>400 ValidationException</code> error.</p> </note> <ul> <li> <p>In <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. For example, <code>2020–07-2T12:15:20.000Z+01:00</code> </p> </li> </ul>',
          ),
        ),
      ),
      DestinationPositions: v.pipe(
        v.pipe(v.array(PositionSchema), v.minLength(1), v.maxLength(350)),
        v.description(
          '<p>The list of destination positions for the route matrix. An array of points, each of which is itself a 2-value array defined in <a href="https://earth-info.nga.mil/GandG/wgs84/index.html">WGS 84</a> format: <code>[longitude, latitude]</code>. For example, <code>[-122.339, 47.615]</code> </p> <important> <p>Depending on the data provider selected in the route calculator resource there may be additional restrictions on the inputs you can choose. See <a href="https://docs.aws.amazon.com/location/latest/developerguide/calculate-route-matrix.html#matrix-routing-position-limits"> Position restrictions</a> in the <i>Amazon Location Service Developer Guide</i>.</p> </important> <note> <p>For route calculators that use Esri as the data provider, if you specify a destination that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html"> moves the position to the nearest road</a>. The snapped value is available in the result in <code>SnappedDestinationPositions</code>.</p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
        ),
      ),
      DistanceUnit: v.optional(
        v.pipe(
          v.picklist(['Kilometers', 'Miles']),
          v.description(
            '<p>Set the unit system to specify the distance.</p> <p>Default Value: <code>Kilometers</code> </p>',
          ),
        ),
      ),
      TravelMode: v.optional(
        v.pipe(
          v.picklist(['Car', 'Truck', 'Walking', 'Bicycle', 'Motorcycle']),
          v.description(
            '<p>Specifies the mode of transport when calculating a route. Used in estimating the speed of travel and road compatibility.</p> <p>The <code>TravelMode</code> you specify also determines how you specify route preferences: </p> <ul> <li> <p>If traveling by <code>Car</code> use the <code>CarModeOptions</code> parameter.</p> </li> <li> <p>If traveling by <code>Truck</code> use the <code>TruckModeOptions</code> parameter.</p> </li> </ul> <note> <p> <code>Bicycle</code> or <code>Motorcycle</code> are only valid when using <code>Grab</code> as a data provider, and only within Southeast Asia.</p> <p> <code>Truck</code> is not available for Grab.</p> <p>For more information about using Grab as a data provider, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps</a> in the <i>Amazon Location Service Developer Guide</i>.</p> </note> <p>Default Value: <code>Car</code> </p>',
          ),
        ),
      ),
      TruckModeOptions: v.optional(
        v.pipe(
          v.partial(
            v.object({
              AvoidFerries: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Avoids ferries when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
                  ),
                ),
              ]),
              AvoidTolls: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Avoids tolls when calculating routes.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
                  ),
                ),
              ]),
              Dimensions: v.intersect([
                TruckDimensionsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "Specifies the truck's dimension specifications including length, height, width, and unit of measurement. Used to avoid roads that can't support the truck's dimensions.",
                  ),
                ),
              ]),
              Weight: v.intersect([
                TruckWeightSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "Specifies the truck's weight specifications including total weight and unit of measurement. Used to avoid roads that can't support the truck's weight.",
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Contains details about additional route preferences for requests that specify <code>TravelMode</code> as <code>Truck</code>.',
          ),
        ),
      ),
    }),
  )
  .output(CalculateRouteMatrixResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoutesV0Calculators = os
  .route({
    method: 'POST',
    path: '/routes/v0/calculators',
    description:
      '<p>Creates a route calculator resource in your Amazon Web Services account.</p> <p>You can send requests to a route calculator resource to estimate travel time, distance, and get directions. A route calculator sources traffic and road network data from your chosen data provider.</p> <note> <p>If your application is tracking or routing assets you use in your business, such as delivery vehicles or employees, you must not use Esri as your geolocation provider. See section 82 of the <a href="http://aws.amazon.com/service-terms">Amazon Web Services service terms</a> for more details.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CalculatorName: v.pipe(
        v.pipe(v.string(), v.regex(/^[-._\w]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description(
          '<p>The name of the route calculator resource. </p> <p>Requirements:</p> <ul> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9) , hyphens (-), periods (.), and underscores (_).</p> </li> <li> <p>Must be a unique Route calculator resource name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleRouteCalculator</code>.</p> </li> </ul>',
        ),
      ),
      DataSource: v.pipe(
        v.string(),
        v.description(
          '<p>Specifies the data provider of traffic and road network data.</p> <note> <p>This field is case-sensitive. Enter the valid values as shown. For example, entering <code>HERE</code> returns an error.</p> </note> <p>Valid values include:</p> <ul> <li> <p> <code>Esri</code> – For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/esri.html">Esri</a>\'s coverage in your region of interest, see <a href="https://doc.arcgis.com/en/arcgis-online/reference/network-coverage.htm">Esri details on street networks and traffic coverage</a>.</p> <p>Route calculators that use Esri as a data source only calculate routes that are shorter than 400 km.</p> </li> <li> <p> <code>Grab</code> – Grab provides routing functionality for Southeast Asia. For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps</a>\' coverage, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html#grab-coverage-area">GrabMaps countries and areas covered</a>.</p> </li> <li> <p> <code>Here</code> – For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/HERE.html">HERE Technologies</a>\' coverage in your region of interest, see <a href="https://developer.here.com/documentation/routing-api/dev_guide/topics/coverage/car-routing.html">HERE car routing coverage</a> and <a href="https://developer.here.com/documentation/routing-api/dev_guide/topics/coverage/truck-routing.html">HERE truck routing coverage</a>.</p> </li> </ul> <p>For additional information , see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Data providers</a> on the <i>Amazon Location Service Developer Guide</i>.</p>',
        ),
      ),
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
          v.description('The optional description for the route calculator resource.'),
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
      Tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            '<p>Applies one or more tags to the route calculator resource. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <ul> <li> <p>For example: { <code>"tag1" : "value1"</code>, <code>"tag2" : "value2"</code>}</p> </li> </ul> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
          ),
        ),
      ),
    }),
  )
  .output(CreateRouteCalculatorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoutesV0CalculatorsCalculatorName = os
  .route({
    method: 'GET',
    path: '/routes/v0/calculators/{CalculatorName}',
    description: 'Retrieves the route calculator resource details.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CalculatorName: v.pipe(
        v.string(),
        v.regex(/^[-._\w]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
    }),
  )
  .output(DescribeRouteCalculatorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRoutesV0CalculatorsCalculatorName = os
  .route({
    method: 'DELETE',
    path: '/routes/v0/calculators/{CalculatorName}',
    description:
      '<p>Deletes a route calculator resource from your Amazon Web Services account.</p> <note> <p>This operation deletes the resource permanently.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CalculatorName: v.pipe(
        v.string(),
        v.regex(/^[-._\w]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
    }),
  )
  .output(DeleteRouteCalculatorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoutesV0CalculatorsCalculatorName = os
  .route({
    method: 'PATCH',
    path: '/routes/v0/calculators/{CalculatorName}',
    description: 'Updates the specified properties for a given route calculator resource.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CalculatorName: v.pipe(
        v.string(),
        v.regex(/^[-._\w]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
          v.description('Updates the description for the route calculator resource.'),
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
    }),
  )
  .output(UpdateRouteCalculatorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoutesV0ListCalculators = os
  .route({
    method: 'POST',
    path: '/routes/v0/list-calculators',
    description: 'Lists route calculator resources in your Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListRouteCalculatorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
