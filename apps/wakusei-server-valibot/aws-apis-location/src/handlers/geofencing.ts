import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BatchDeleteGeofenceResponseSchema,
  BatchEvaluateGeofencesResponseSchema,
  BatchPutGeofenceRequestEntrySchema,
  BatchPutGeofenceResponseSchema,
  CircleSchema,
  CreateGeofenceCollectionResponseSchema,
  DeleteGeofenceCollectionResponseSchema,
  DescribeGeofenceCollectionResponseSchema,
  DevicePositionUpdateSchema,
  GetGeofenceResponseSchema,
  IdSchema,
  LinearRingsSchema,
  ListGeofenceCollectionsResponseSchema,
  ListGeofencesResponseSchema,
  PutGeofenceResponseSchema,
  TagValueSchema,
  UpdateGeofenceCollectionResponseSchema,
} from '../components'

export const postGeofencingV0CollectionsCollectionNameDeleteGeofences = os
  .route({
    method: 'POST',
    path: '/geofencing/v0/collections/{CollectionName}/delete-geofences',
    description:
      '<p>Deletes a batch of geofences from a geofence collection.</p> <note> <p>This operation deletes the resource permanently.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CollectionName: v.pipe(
        v.string(),
        v.regex(/^[-._\w]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      GeofenceIds: v.pipe(
        v.pipe(v.array(IdSchema), v.minLength(1), v.maxLength(10)),
        v.description('The batch of geofences to be deleted.'),
      ),
    }),
  )
  .output(BatchDeleteGeofenceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGeofencingV0CollectionsCollectionNamePositions = os
  .route({
    method: 'POST',
    path: '/geofencing/v0/collections/{CollectionName}/positions',
    description:
      '<p>Evaluates device positions against the geofence geometries from a given geofence collection.</p> <p>This operation always returns an empty response because geofences are asynchronously evaluated. The evaluation determines if the device has entered or exited a geofenced area, and then publishes one of the following events to Amazon EventBridge:</p> <ul> <li> <p> <code>ENTER</code> if Amazon Location determines that the tracked device has entered a geofenced area.</p> </li> <li> <p> <code>EXIT</code> if Amazon Location determines that the tracked device has exited a geofenced area.</p> </li> </ul> <note> <p>The last geofence that a device was observed within is tracked for 30 days after the most recent device position update.</p> </note> <note> <p>Geofence evaluation uses the given device position. It does not account for the optional <code>Accuracy</code> of a <code>DevicePositionUpdate</code>.</p> </note> <note> <p>The <code>DeviceID</code> is used as a string to represent the device. You do not need to have a <code>Tracker</code> associated with the <code>DeviceID</code>.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CollectionName: v.pipe(
        v.string(),
        v.regex(/^[-._\w]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      DevicePositionUpdates: v.pipe(
        v.pipe(v.array(DevicePositionUpdateSchema), v.minLength(1), v.maxLength(10)),
        v.description(
          'Contains device details for each device to be evaluated against the given geofence collection.',
        ),
      ),
    }),
  )
  .output(BatchEvaluateGeofencesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGeofencingV0CollectionsCollectionNamePutGeofences = os
  .route({
    method: 'POST',
    path: '/geofencing/v0/collections/{CollectionName}/put-geofences',
    description:
      'A batch request for storing geofence geometries into a given geofence collection, or updates the geometry of an existing geofence if a geofence ID is included in the request.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CollectionName: v.pipe(
        v.string(),
        v.regex(/^[-._\w]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      Entries: v.pipe(
        v.pipe(v.array(BatchPutGeofenceRequestEntrySchema), v.minLength(1), v.maxLength(10)),
        v.description('The batch of geofences to be stored in a geofence collection.'),
      ),
    }),
  )
  .output(BatchPutGeofenceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGeofencingV0Collections = os
  .route({
    method: 'POST',
    path: '/geofencing/v0/collections',
    description: 'Creates a geofence collection, which manages and stores geofences.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CollectionName: v.pipe(
        v.pipe(v.string(), v.regex(/^[-._\w]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description(
          '<p>A custom name for the geofence collection.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_). </p> </li> <li> <p>Must be a unique geofence collection name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleGeofenceCollection</code>.</p> </li> </ul>',
        ),
      ),
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
          v.description('An optional description for the geofence collection.'),
        ),
      ),
      KmsKeyId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description(
            'A key identifier for an <a href="https://docs.aws.amazon.com/kms/latest/developerguide/create-keys.html">Amazon Web Services KMS customer managed key</a>. Enter a key ID, key ARN, alias name, or alias ARN. ',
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
            '<p>Applies one or more tags to the geofence collection. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
          ),
        ),
      ),
    }),
  )
  .output(CreateGeofenceCollectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGeofencingV0CollectionsCollectionName = os
  .route({
    method: 'GET',
    path: '/geofencing/v0/collections/{CollectionName}',
    description: 'Retrieves the geofence collection details.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CollectionName: v.pipe(
        v.string(),
        v.regex(/^[-._\w]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
    }),
  )
  .output(DescribeGeofenceCollectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGeofencingV0CollectionsCollectionName = os
  .route({
    method: 'DELETE',
    path: '/geofencing/v0/collections/{CollectionName}',
    description:
      '<p>Deletes a geofence collection from your Amazon Web Services account.</p> <note> <p>This operation deletes the resource permanently. If the geofence collection is the target of a tracker resource, the devices will no longer be monitored.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CollectionName: v.pipe(
        v.string(),
        v.regex(/^[-._\w]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
    }),
  )
  .output(DeleteGeofenceCollectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchGeofencingV0CollectionsCollectionName = os
  .route({
    method: 'PATCH',
    path: '/geofencing/v0/collections/{CollectionName}',
    description: 'Updates the specified properties of a given geofence collection.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CollectionName: v.pipe(
        v.string(),
        v.regex(/^[-._\w]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
          v.description('Updates the description for the geofence collection.'),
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
  .output(UpdateGeofenceCollectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGeofencingV0CollectionsCollectionNameGeofencesGeofenceId = os
  .route({
    method: 'GET',
    path: '/geofencing/v0/collections/{CollectionName}/geofences/{GeofenceId}',
    description: 'Retrieves the geofence details from a geofence collection.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CollectionName: v.pipe(
        v.string(),
        v.regex(/^[-._\w]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      GeofenceId: v.pipe(
        v.string(),
        v.regex(/^[-._\p{L}\p{N}]+$/u),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
    }),
  )
  .output(GetGeofenceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGeofencingV0CollectionsCollectionNameGeofencesGeofenceId = os
  .route({
    method: 'PUT',
    path: '/geofencing/v0/collections/{CollectionName}/geofences/{GeofenceId}',
    description:
      'Stores a geofence geometry in a given geofence collection, or updates the geometry of an existing geofence if a geofence ID is included in the request. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CollectionName: v.pipe(
        v.string(),
        v.regex(/^[-._\w]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      GeofenceId: v.pipe(
        v.string(),
        v.regex(/^[-._\p{L}\p{N}]+$/u),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      Geometry: v.pipe(
        v.partial(
          v.object({
            Circle: v.intersect([
              CircleSchema,
              v.pipe(
                v.any(),
                v.description('A circle on the earth, as defined by a center point and a radius.'),
              ),
            ]),
            Polygon: v.intersect([
              LinearRingsSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>A polygon is a list of linear rings which are each made up of a list of vertices.</p> <p>Each vertex is a 2-dimensional point of the form: <code>[longitude, latitude]</code>. This is represented as an array of doubles of length 2 (so <code>[double, double]</code>).</p> <p>An array of 4 or more vertices, where the first and last vertex are the same (to form a closed boundary), is called a linear ring. The linear ring vertices must be listed in counter-clockwise order around the ring’s interior. The linear ring is represented as an array of vertices, or an array of arrays of doubles (<code>[[double, double], ...]</code>).</p> <p>A geofence consists of a single linear ring. To allow for future expansion, the Polygon parameter takes an array of linear rings, which is represented as an array of arrays of arrays of doubles (<code>[[[double, double], ...], ...]</code>).</p> <p>A linear ring for use in geofences can consist of between 4 and 1,000 vertices.</p>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          "<p>Contains the geofence geometry details.</p> <p>A geofence geometry is made up of either a polygon or a circle. Can be either a polygon or a circle. Including both will return a validation error.</p> <note> <p>Amazon Location doesn't currently support polygons with holes, multipolygons, polygons that are wound clockwise, or that cross the antimeridian. </p> </note>",
        ),
      ),
    }),
  )
  .output(PutGeofenceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGeofencingV0ListCollections = os
  .route({
    method: 'POST',
    path: '/geofencing/v0/list-collections',
    description: 'Lists geofence collections in your Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListGeofenceCollectionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGeofencingV0CollectionsCollectionNameListGeofences = os
  .route({
    method: 'POST',
    path: '/geofencing/v0/collections/{CollectionName}/list-geofences',
    description: 'Lists geofences stored in a given geofence collection.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CollectionName: v.pipe(
        v.string(),
        v.regex(/^[-._\w]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListGeofencesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
