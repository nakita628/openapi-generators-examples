import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  BaseCollectionPaginationCountResponseSchema,
  BaseDeltaFunctionResponseSchema,
  MicrosoftGraphAppRoleAssignmentCollectionResponseSchema,
  MicrosoftGraphAppRoleAssignmentSchema,
  MicrosoftGraphApplicationCollectionResponseSchema,
  MicrosoftGraphApplicationSchema,
  MicrosoftGraphDeviceCollectionResponseSchema,
  MicrosoftGraphDeviceSchema,
  MicrosoftGraphDirectoryObjectCollectionResponseSchema,
  MicrosoftGraphDirectoryObjectSchema,
  MicrosoftGraphEndpointCollectionResponseSchema,
  MicrosoftGraphEndpointSchema,
  MicrosoftGraphExtensionCollectionResponseSchema,
  MicrosoftGraphExtensionPropertySchema,
  MicrosoftGraphExtensionSchema,
  MicrosoftGraphGroupCollectionResponseSchema,
  MicrosoftGraphGroupSchema,
  MicrosoftGraphOrgContactCollectionResponseSchema,
  MicrosoftGraphOrgContactSchema,
  MicrosoftGraphServicePrincipalCollectionResponseSchema,
  MicrosoftGraphServicePrincipalSchema,
  MicrosoftGraphUserCollectionResponseSchema,
  MicrosoftGraphUserSchema,
  StringCollectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const devicesRouter = t.router({
  getDevices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'deletedDateTime',
                'deletedDateTime desc',
                'accountEnabled',
                'accountEnabled desc',
                'alternativeSecurityIds',
                'alternativeSecurityIds desc',
                'approximateLastSignInDateTime',
                'approximateLastSignInDateTime desc',
                'complianceExpirationDateTime',
                'complianceExpirationDateTime desc',
                'deviceId',
                'deviceId desc',
                'deviceMetadata',
                'deviceMetadata desc',
                'deviceVersion',
                'deviceVersion desc',
                'displayName',
                'displayName desc',
                'isCompliant',
                'isCompliant desc',
                'isManaged',
                'isManaged desc',
                'mdmAppId',
                'mdmAppId desc',
                'onPremisesLastSyncDateTime',
                'onPremisesLastSyncDateTime desc',
                'onPremisesSyncEnabled',
                'onPremisesSyncEnabled desc',
                'operatingSystem',
                'operatingSystem desc',
                'operatingSystemVersion',
                'operatingSystemVersion desc',
                'physicalIds',
                'physicalIds desc',
                'profileType',
                'profileType desc',
                'systemLabels',
                'systemLabels desc',
                'trustType',
                'trustType desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'accountEnabled',
                'alternativeSecurityIds',
                'approximateLastSignInDateTime',
                'complianceExpirationDateTime',
                'deviceId',
                'deviceMetadata',
                'deviceVersion',
                'displayName',
                'isCompliant',
                'isManaged',
                'mdmAppId',
                'onPremisesLastSyncDateTime',
                'onPremisesSyncEnabled',
                'operatingSystem',
                'operatingSystemVersion',
                'physicalIds',
                'profileType',
                'systemLabels',
                'trustType',
                'memberOf',
                'registeredOwners',
                'registeredUsers',
                'transitiveMemberOf',
                'extensions',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'memberOf',
                'registeredOwners',
                'registeredUsers',
                'transitiveMemberOf',
                'extensions',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevices: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphDeviceSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesMicrosoftGraphDelta: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'accountEnabled',
                'alternativeSecurityIds',
                'approximateLastSignInDateTime',
                'complianceExpirationDateTime',
                'deviceId',
                'deviceMetadata',
                'deviceVersion',
                'displayName',
                'isCompliant',
                'isManaged',
                'mdmAppId',
                'onPremisesLastSyncDateTime',
                'onPremisesSyncEnabled',
                'operatingSystem',
                'operatingSystemVersion',
                'physicalIds',
                'profileType',
                'systemLabels',
                'trustType',
                'memberOf',
                'registeredOwners',
                'registeredUsers',
                'transitiveMemberOf',
                'extensions',
              ]),
            ).check(Schema.isUnique()),
          ),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'deletedDateTime',
                'deletedDateTime desc',
                'accountEnabled',
                'accountEnabled desc',
                'alternativeSecurityIds',
                'alternativeSecurityIds desc',
                'approximateLastSignInDateTime',
                'approximateLastSignInDateTime desc',
                'complianceExpirationDateTime',
                'complianceExpirationDateTime desc',
                'deviceId',
                'deviceId desc',
                'deviceMetadata',
                'deviceMetadata desc',
                'deviceVersion',
                'deviceVersion desc',
                'displayName',
                'displayName desc',
                'isCompliant',
                'isCompliant desc',
                'isManaged',
                'isManaged desc',
                'mdmAppId',
                'mdmAppId desc',
                'onPremisesLastSyncDateTime',
                'onPremisesLastSyncDateTime desc',
                'onPremisesSyncEnabled',
                'onPremisesSyncEnabled desc',
                'operatingSystem',
                'operatingSystem desc',
                'operatingSystemVersion',
                'operatingSystemVersion desc',
                'physicalIds',
                'physicalIds desc',
                'profileType',
                'profileType desc',
                'systemLabels',
                'systemLabels desc',
                'trustType',
                'trustType desc',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseDeltaFunctionResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(
              Schema.Array(
                Schema.Union([MicrosoftGraphDeviceSchema, Schema.NullOr(Schema.Struct({}))]),
              ),
            ),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesMicrosoftGraphGetAvailableExtensionProperties: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isSyncedFromOnPremises: Schema.NullOr(Schema.Boolean).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(Schema.Array(MicrosoftGraphExtensionPropertySchema)),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesMicrosoftGraphGetByIds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
          types: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(Schema.Array(MicrosoftGraphDirectoryObjectSchema)),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesMicrosoftGraphValidateProperties: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          displayName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          entityType: Schema.optionalKey(Schema.NullOr(Schema.String)),
          mailNickname: Schema.optionalKey(Schema.NullOr(Schema.String)),
          onBehalfOfUserId: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isUUID(),
                Schema.isPattern(
                  /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
                ),
              ),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'accountEnabled',
                'alternativeSecurityIds',
                'approximateLastSignInDateTime',
                'complianceExpirationDateTime',
                'deviceId',
                'deviceMetadata',
                'deviceVersion',
                'displayName',
                'isCompliant',
                'isManaged',
                'mdmAppId',
                'onPremisesLastSyncDateTime',
                'onPremisesSyncEnabled',
                'operatingSystem',
                'operatingSystemVersion',
                'physicalIds',
                'profileType',
                'systemLabels',
                'trustType',
                'memberOf',
                'registeredOwners',
                'registeredUsers',
                'transitiveMemberOf',
                'extensions',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'memberOf',
                'registeredOwners',
                'registeredUsers',
                'transitiveMemberOf',
                'extensions',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDevicesDeviceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'device-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDevicesDeviceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'device-id': Schema.String, body: MicrosoftGraphDeviceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdExtensions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'id desc'])).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(Schema.Array(Schema.Literal('id')).check(Schema.isUnique())),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphExtensionCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesDeviceIdExtensions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'device-id': Schema.String, body: MicrosoftGraphExtensionSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphExtensionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdExtensionsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdExtensionsExtensionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          'extension-id': Schema.String,
          $select: Schema.optionalKey(Schema.Array(Schema.Literal('id')).check(Schema.isUnique())),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphExtensionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDevicesDeviceIdExtensionsExtensionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'device-id': Schema.String, 'extension-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDevicesDeviceIdExtensionsExtensionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          'extension-id': Schema.String,
          body: MicrosoftGraphExtensionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphExtensionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOf: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDirectoryObjectCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfMicrosoftGraphApplication: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphApplicationCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfMicrosoftGraphApplicationCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfMicrosoftGraphDevice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfMicrosoftGraphDeviceCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfMicrosoftGraphGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphGroupCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfMicrosoftGraphGroupCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfMicrosoftGraphOrgContact: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphOrgContactCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfMicrosoftGraphOrgContactCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfMicrosoftGraphServicePrincipal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphServicePrincipalCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfMicrosoftGraphServicePrincipalCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfMicrosoftGraphUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUserCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfMicrosoftGraphUserCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfDirectoryObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          'directoryObject-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDirectoryObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfDirectoryObjectIdMicrosoftGraphApplication: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          'directoryObject-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphApplicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfDirectoryObjectIdMicrosoftGraphDevice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          'directoryObject-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfDirectoryObjectIdMicrosoftGraphGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          'directoryObject-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfDirectoryObjectIdMicrosoftGraphOrgContact: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          'directoryObject-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphOrgContactSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfDirectoryObjectIdMicrosoftGraphServicePrincipal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          'directoryObject-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphServicePrincipalSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfDirectoryObjectIdMicrosoftGraphUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          'directoryObject-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesDeviceIdMicrosoftGraphCheckMemberGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          groupIds: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({ value: Schema.optionalKey(Schema.Array(Schema.String)) })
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesDeviceIdMicrosoftGraphCheckMemberObjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({ value: Schema.optionalKey(Schema.Array(Schema.String)) })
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesDeviceIdMicrosoftGraphGetMemberGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          securityEnabledOnly: Schema.NullOr(Schema.Boolean).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({ value: Schema.optionalKey(Schema.Array(Schema.String)) })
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesDeviceIdMicrosoftGraphGetMemberObjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          securityEnabledOnly: Schema.NullOr(Schema.Boolean).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({ value: Schema.optionalKey(Schema.Array(Schema.String)) })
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesDeviceIdMicrosoftGraphRestore: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'device-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([MicrosoftGraphDirectoryObjectSchema, Schema.NullOr(Schema.Struct({}))]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDirectoryObjectCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwnersCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwnersRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StringCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesDeviceIdRegisteredOwnersRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          '@odata.id': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwnersMicrosoftGraphAppRoleAssignment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAppRoleAssignmentCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwnersMicrosoftGraphAppRoleAssignmentCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwnersMicrosoftGraphEndpoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEndpointCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwnersMicrosoftGraphEndpointCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwnersMicrosoftGraphServicePrincipal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphServicePrincipalCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwnersMicrosoftGraphServicePrincipalCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwnersMicrosoftGraphUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUserCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwnersMicrosoftGraphUserCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDevicesDeviceIdRegisteredOwnersDirectoryObjectIdRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          'directoryObject-id': Schema.String,
          '@id': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwnersDirectoryObjectIdMicrosoftGraphAppRoleAssignment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          'directoryObject-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAppRoleAssignmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwnersDirectoryObjectIdMicrosoftGraphEndpoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          'directoryObject-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEndpointSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwnersDirectoryObjectIdMicrosoftGraphServicePrincipal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          'directoryObject-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphServicePrincipalSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwnersDirectoryObjectIdMicrosoftGraphUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          'directoryObject-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDirectoryObjectCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredUsersCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredUsersMicrosoftGraphAppRoleAssignment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAppRoleAssignmentCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredUsersMicrosoftGraphAppRoleAssignmentCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredUsersMicrosoftGraphEndpoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEndpointCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredUsersMicrosoftGraphEndpointCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredUsersMicrosoftGraphServicePrincipal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphServicePrincipalCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredUsersMicrosoftGraphServicePrincipalCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredUsersMicrosoftGraphUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUserCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredUsersMicrosoftGraphUserCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredUsersDirectoryObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          'directoryObject-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDirectoryObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredUsersDirectoryObjectIdMicrosoftGraphAppRoleAssignment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          'directoryObject-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAppRoleAssignmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredUsersDirectoryObjectIdMicrosoftGraphEndpoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          'directoryObject-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEndpointSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredUsersDirectoryObjectIdMicrosoftGraphServicePrincipal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          'directoryObject-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphServicePrincipalSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredUsersDirectoryObjectIdMicrosoftGraphUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          'directoryObject-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOf: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDirectoryObjectCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphApplication: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphApplicationCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphApplicationCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphDevice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphDeviceCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphGroupCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphGroupCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphOrgContact: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphOrgContactCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphOrgContactCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphServicePrincipal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphServicePrincipalCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphServicePrincipalCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUserCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphUserCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfDirectoryObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          'directoryObject-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDirectoryObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphApplication: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          'directoryObject-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphApplicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphDevice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          'directoryObject-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          'directoryObject-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphOrgContact: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          'directoryObject-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphOrgContactSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphServicePrincipal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          'directoryObject-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphServicePrincipalSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'device-id': Schema.String,
          'directoryObject-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
