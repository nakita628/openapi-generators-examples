import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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

const t = initTRPC.create()

export const geofencingRouter = t.router({
  postGeofencingV0CollectionsCollectionNameDeleteGeofences: t.procedure
    .input(
      z.object({
        CollectionName: z
          .string()
          .regex(/^[-._\w]+$/)
          .min(1)
          .max(100),
        GeofenceIds: z
          .array(IdSchema)
          .min(1)
          .max(10)
          .meta({ description: 'The batch of geofences to be deleted.' }),
      }),
    )
    .output(BatchDeleteGeofenceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGeofencingV0CollectionsCollectionNamePositions: t.procedure
    .input(
      z.object({
        CollectionName: z
          .string()
          .regex(/^[-._\w]+$/)
          .min(1)
          .max(100),
        DevicePositionUpdates: z
          .array(DevicePositionUpdateSchema)
          .min(1)
          .max(10)
          .meta({
            description:
              'Contains device details for each device to be evaluated against the given geofence collection.',
          }),
      }),
    )
    .output(BatchEvaluateGeofencesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGeofencingV0CollectionsCollectionNamePutGeofences: t.procedure
    .input(
      z.object({
        CollectionName: z
          .string()
          .regex(/^[-._\w]+$/)
          .min(1)
          .max(100),
        Entries: z
          .array(BatchPutGeofenceRequestEntrySchema)
          .min(1)
          .max(10)
          .meta({ description: 'The batch of geofences to be stored in a geofence collection.' }),
      }),
    )
    .output(BatchPutGeofenceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGeofencingV0Collections: t.procedure
    .input(
      z.object({
        CollectionName: z
          .string()
          .regex(/^[-._\w]+$/)
          .min(1)
          .max(100)
          .meta({
            description:
              '<p>A custom name for the geofence collection.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_). </p> </li> <li> <p>Must be a unique geofence collection name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleGeofenceCollection</code>.</p> </li> </ul>',
          }),
        Description: z
          .string()
          .min(0)
          .max(1000)
          .meta({ description: 'An optional description for the geofence collection.' })
          .exactOptional(),
        KmsKeyId: z
          .string()
          .min(1)
          .max(2048)
          .meta({
            description:
              'A key identifier for an <a href="https://docs.aws.amazon.com/kms/latest/developerguide/create-keys.html">Amazon Web Services KMS customer managed key</a>. Enter a key ID, key ARN, alias name, or alias ARN. ',
          })
          .exactOptional(),
        PricingPlan: z
          .enum(['RequestBasedUsage', 'MobileAssetTracking', 'MobileAssetManagement'])
          .meta({
            description:
              'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
          })
          .exactOptional(),
        PricingPlanDataSource: z
          .string()
          .meta({ description: 'This parameter is no longer used.' })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              '<p>Applies one or more tags to the geofence collection. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
          })
          .exactOptional(),
      }),
    )
    .output(CreateGeofenceCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGeofencingV0CollectionsCollectionName: t.procedure
    .input(
      z.object({
        CollectionName: z
          .string()
          .regex(/^[-._\w]+$/)
          .min(1)
          .max(100),
      }),
    )
    .output(DescribeGeofenceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGeofencingV0CollectionsCollectionName: t.procedure
    .input(
      z.object({
        CollectionName: z
          .string()
          .regex(/^[-._\w]+$/)
          .min(1)
          .max(100),
      }),
    )
    .output(DeleteGeofenceCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGeofencingV0CollectionsCollectionName: t.procedure
    .input(
      z.object({
        CollectionName: z
          .string()
          .regex(/^[-._\w]+$/)
          .min(1)
          .max(100),
        Description: z
          .string()
          .min(0)
          .max(1000)
          .meta({ description: 'Updates the description for the geofence collection.' })
          .exactOptional(),
        PricingPlan: z
          .enum(['RequestBasedUsage', 'MobileAssetTracking', 'MobileAssetManagement'])
          .meta({
            description:
              'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
          })
          .exactOptional(),
        PricingPlanDataSource: z
          .string()
          .meta({ description: 'This parameter is no longer used.' })
          .exactOptional(),
      }),
    )
    .output(UpdateGeofenceCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGeofencingV0CollectionsCollectionNameGeofencesGeofenceId: t.procedure
    .input(
      z.object({
        CollectionName: z
          .string()
          .regex(/^[-._\w]+$/)
          .min(1)
          .max(100),
        GeofenceId: z
          .string()
          .regex(/^[-._\p{L}\p{N}]+$/u)
          .min(1)
          .max(100),
      }),
    )
    .output(GetGeofenceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGeofencingV0CollectionsCollectionNameGeofencesGeofenceId: t.procedure
    .input(
      z.object({
        CollectionName: z
          .string()
          .regex(/^[-._\w]+$/)
          .min(1)
          .max(100),
        GeofenceId: z
          .string()
          .regex(/^[-._\p{L}\p{N}]+$/u)
          .min(1)
          .max(100),
        Geometry: z
          .object({
            Circle: z
              .intersection(
                CircleSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A circle on the earth, as defined by a center point and a radius.',
                  }),
              )
              .exactOptional(),
            Polygon: z
              .intersection(
                LinearRingsSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A polygon is a list of linear rings which are each made up of a list of vertices.</p> <p>Each vertex is a 2-dimensional point of the form: <code>[longitude, latitude]</code>. This is represented as an array of doubles of length 2 (so <code>[double, double]</code>).</p> <p>An array of 4 or more vertices, where the first and last vertex are the same (to form a closed boundary), is called a linear ring. The linear ring vertices must be listed in counter-clockwise order around the ring’s interior. The linear ring is represented as an array of vertices, or an array of arrays of doubles (<code>[[double, double], ...]</code>).</p> <p>A geofence consists of a single linear ring. To allow for future expansion, the Polygon parameter takes an array of linear rings, which is represented as an array of arrays of arrays of doubles (<code>[[[double, double], ...], ...]</code>).</p> <p>A linear ring for use in geofences can consist of between 4 and 1,000 vertices.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              "<p>Contains the geofence geometry details.</p> <p>A geofence geometry is made up of either a polygon or a circle. Can be either a polygon or a circle. Including both will return a validation error.</p> <note> <p>Amazon Location doesn't currently support polygons with holes, multipolygons, polygons that are wound clockwise, or that cross the antimeridian. </p> </note>",
          }),
      }),
    )
    .output(PutGeofenceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGeofencingV0ListCollections: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListGeofenceCollectionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGeofencingV0CollectionsCollectionNameListGeofences: t.procedure
    .input(
      z.object({
        CollectionName: z
          .string()
          .regex(/^[-._\w]+$/)
          .min(1)
          .max(100),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListGeofencesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
