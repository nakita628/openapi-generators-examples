import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CollectionName: Schema.String.check(
            Schema.isPattern(/^[-._\w]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          GeofenceIds: Schema.Array(IdSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(10))
            .annotate({ description: 'The batch of geofences to be deleted.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchDeleteGeofenceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGeofencingV0CollectionsCollectionNamePositions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CollectionName: Schema.String.check(
            Schema.isPattern(/^[-._\w]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          DevicePositionUpdates: Schema.Array(DevicePositionUpdateSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(10))
            .annotate({
              description:
                'Contains device details for each device to be evaluated against the given geofence collection.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchEvaluateGeofencesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGeofencingV0CollectionsCollectionNamePutGeofences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CollectionName: Schema.String.check(
            Schema.isPattern(/^[-._\w]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          Entries: Schema.Array(BatchPutGeofenceRequestEntrySchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(10))
            .annotate({
              description: 'The batch of geofences to be stored in a geofence collection.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchPutGeofenceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGeofencingV0Collections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CollectionName: Schema.String.check(
            Schema.isPattern(/^[-._\w]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({
            description:
              '<p>A custom name for the geofence collection.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_). </p> </li> <li> <p>Must be a unique geofence collection name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleGeofenceCollection</code>.</p> </li> </ul>',
          }),
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ description: 'An optional description for the geofence collection.' }),
          ),
          KmsKeyId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({
              description:
                'A key identifier for an <a href="https://docs.aws.amazon.com/kms/latest/developerguide/create-keys.html">Amazon Web Services KMS customer managed key</a>. Enter a key ID, key ARN, alias name, or alias ARN. ',
            }),
          ),
          PricingPlan: Schema.optionalKey(
            Schema.Literals([
              'RequestBasedUsage',
              'MobileAssetTracking',
              'MobileAssetManagement',
            ]).annotate({
              description:
                'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
            }),
          ),
          PricingPlanDataSource: Schema.optionalKey(
            Schema.String.annotate({ description: 'This parameter is no longer used.' }),
          ),
          Tags: Schema.optionalKey(
            Schema.Record(Schema.String, TagValueSchema).annotate({
              description:
                '<p>Applies one or more tags to the geofence collection. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateGeofenceCollectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGeofencingV0CollectionsCollectionName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CollectionName: Schema.String.check(
            Schema.isPattern(/^[-._\w]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeGeofenceCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGeofencingV0CollectionsCollectionName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CollectionName: Schema.String.check(
            Schema.isPattern(/^[-._\w]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteGeofenceCollectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGeofencingV0CollectionsCollectionName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CollectionName: Schema.String.check(
            Schema.isPattern(/^[-._\w]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ description: 'Updates the description for the geofence collection.' }),
          ),
          PricingPlan: Schema.optionalKey(
            Schema.Literals([
              'RequestBasedUsage',
              'MobileAssetTracking',
              'MobileAssetManagement',
            ]).annotate({
              description:
                'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
            }),
          ),
          PricingPlanDataSource: Schema.optionalKey(
            Schema.String.annotate({ description: 'This parameter is no longer used.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateGeofenceCollectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGeofencingV0CollectionsCollectionNameGeofencesGeofenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CollectionName: Schema.String.check(
            Schema.isPattern(/^[-._\w]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          GeofenceId: Schema.String.check(
            Schema.isPattern(/^[-._\p{L}\p{N}]+$/u),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetGeofenceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGeofencingV0CollectionsCollectionNameGeofencesGeofenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CollectionName: Schema.String.check(
            Schema.isPattern(/^[-._\w]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          GeofenceId: Schema.String.check(
            Schema.isPattern(/^[-._\p{L}\p{N}]+$/u),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          Geometry: Schema.Struct({
            Circle: Schema.optionalKey(
              (() => {
                const M0 = CircleSchema
                const M1 = Schema.Unknown.annotate({
                  description: 'A circle on the earth, as defined by a center point and a radius.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            Polygon: Schema.optionalKey(
              (() => {
                const M0 = LinearRingsSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    '<p>A polygon is a list of linear rings which are each made up of a list of vertices.</p> <p>Each vertex is a 2-dimensional point of the form: <code>[longitude, latitude]</code>. This is represented as an array of doubles of length 2 (so <code>[double, double]</code>).</p> <p>An array of 4 or more vertices, where the first and last vertex are the same (to form a closed boundary), is called a linear ring. The linear ring vertices must be listed in counter-clockwise order around the ring’s interior. The linear ring is represented as an array of vertices, or an array of arrays of doubles (<code>[[double, double], ...]</code>).</p> <p>A geofence consists of a single linear ring. To allow for future expansion, the Polygon parameter takes an array of linear rings, which is represented as an array of arrays of arrays of doubles (<code>[[[double, double], ...], ...]</code>).</p> <p>A linear ring for use in geofences can consist of between 4 and 1,000 vertices.</p>',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
          }).annotate({
            description:
              "<p>Contains the geofence geometry details.</p> <p>A geofence geometry is made up of either a polygon or a circle. Can be either a polygon or a circle. Including both will return a validation error.</p> <note> <p>Amazon Location doesn't currently support polygons with holes, multipolygons, polygons that are wound clockwise, or that cross the antimeridian. </p> </note>",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PutGeofenceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGeofencingV0ListCollections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListGeofenceCollectionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGeofencingV0CollectionsCollectionNameListGeofences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CollectionName: Schema.String.check(
            Schema.isPattern(/^[-._\w]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListGeofencesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
