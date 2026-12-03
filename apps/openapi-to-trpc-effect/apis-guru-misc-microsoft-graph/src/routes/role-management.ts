import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  BaseCollectionPaginationCountResponseSchema,
  MicrosoftGraphAppScopeSchema,
  MicrosoftGraphDirectoryObjectSchema,
  MicrosoftGraphRbacApplicationSchema,
  MicrosoftGraphRoleAssignmentScheduleFilterByCurrentUserOptionsSchema,
  MicrosoftGraphRoleAssignmentScheduleInstanceFilterByCurrentUserOptionsSchema,
  MicrosoftGraphRoleAssignmentScheduleRequestFilterByCurrentUserOptionsSchema,
  MicrosoftGraphRoleEligibilityScheduleFilterByCurrentUserOptionsSchema,
  MicrosoftGraphRoleEligibilityScheduleInstanceFilterByCurrentUserOptionsSchema,
  MicrosoftGraphRoleEligibilityScheduleRequestFilterByCurrentUserOptionsSchema,
  MicrosoftGraphRoleManagementSchema,
  MicrosoftGraphUnifiedRoleAssignmentCollectionResponseSchema,
  MicrosoftGraphUnifiedRoleAssignmentScheduleCollectionResponseSchema,
  MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceCollectionResponseSchema,
  MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema,
  MicrosoftGraphUnifiedRoleAssignmentScheduleRequestCollectionResponseSchema,
  MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema,
  MicrosoftGraphUnifiedRoleAssignmentScheduleSchema,
  MicrosoftGraphUnifiedRoleAssignmentSchema,
  MicrosoftGraphUnifiedRoleDefinitionCollectionResponseSchema,
  MicrosoftGraphUnifiedRoleDefinitionSchema,
  MicrosoftGraphUnifiedRoleEligibilityScheduleCollectionResponseSchema,
  MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceCollectionResponseSchema,
  MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema,
  MicrosoftGraphUnifiedRoleEligibilityScheduleRequestCollectionResponseSchema,
  MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema,
  MicrosoftGraphUnifiedRoleEligibilityScheduleSchema,
} from '../components'

const t = initTRPC.create()

export const roleManagementRouter = t.router({
  getRoleManagement: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['directory', 'entitlementManagement'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'directory', 'entitlementManagement'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphRoleManagementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleManagement: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphRoleManagementSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphRoleManagementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'roleAssignments',
                'roleDefinitions',
                'roleAssignmentScheduleInstances',
                'roleAssignmentScheduleRequests',
                'roleAssignmentSchedules',
                'roleEligibilityScheduleInstances',
                'roleEligibilityScheduleRequests',
                'roleEligibilitySchedules',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'roleAssignments',
                'roleDefinitions',
                'roleAssignmentScheduleInstances',
                'roleAssignmentScheduleRequests',
                'roleAssignmentSchedules',
                'roleEligibilityScheduleInstances',
                'roleEligibilityScheduleRequests',
                'roleEligibilitySchedules',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphRbacApplicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleManagementDirectory: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchRoleManagementDirectory: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphRbacApplicationSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphRbacApplicationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentScheduleInstances: t.procedure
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
                'appScopeId',
                'appScopeId desc',
                'directoryScopeId',
                'directoryScopeId desc',
                'principalId',
                'principalId desc',
                'roleDefinitionId',
                'roleDefinitionId desc',
                'assignmentType',
                'assignmentType desc',
                'endDateTime',
                'endDateTime desc',
                'memberType',
                'memberType desc',
                'roleAssignmentOriginId',
                'roleAssignmentOriginId desc',
                'roleAssignmentScheduleId',
                'roleAssignmentScheduleId desc',
                'startDateTime',
                'startDateTime desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'appScopeId',
                'directoryScopeId',
                'principalId',
                'roleDefinitionId',
                'assignmentType',
                'endDateTime',
                'memberType',
                'roleAssignmentOriginId',
                'roleAssignmentScheduleId',
                'startDateTime',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'activatedUsing',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'activatedUsing',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementDirectoryRoleAssignmentScheduleInstances: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentScheduleInstancesCount: t.procedure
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
  getRoleManagementDirectoryRoleAssignmentScheduleInstancesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            on: MicrosoftGraphRoleAssignmentScheduleInstanceFilterByCurrentUserOptionsSchema,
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
                  'appScopeId',
                  'directoryScopeId',
                  'principalId',
                  'roleDefinitionId',
                  'assignmentType',
                  'endDateTime',
                  'memberType',
                  'roleAssignmentOriginId',
                  'roleAssignmentScheduleId',
                  'startDateTime',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                  'activatedUsing',
                ]),
              ).check(Schema.isUnique()),
            ),
            $orderby: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'id desc',
                  'appScopeId',
                  'appScopeId desc',
                  'directoryScopeId',
                  'directoryScopeId desc',
                  'principalId',
                  'principalId desc',
                  'roleDefinitionId',
                  'roleDefinitionId desc',
                  'assignmentType',
                  'assignmentType desc',
                  'endDateTime',
                  'endDateTime desc',
                  'memberType',
                  'memberType desc',
                  'roleAssignmentOriginId',
                  'roleAssignmentOriginId desc',
                  'roleAssignmentScheduleId',
                  'roleAssignmentScheduleId desc',
                  'startDateTime',
                  'startDateTime desc',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          (() => {
            const M0 = BaseCollectionPaginationCountResponseSchema
            const M1 = Schema.Struct({
              value: Schema.optionalKey(
                Schema.Array(
                  Schema.Union([
                    MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema,
                    Schema.NullOr(Schema.Struct({})),
                  ]),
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
  getRoleManagementDirectoryRoleAssignmentScheduleInstancesUnifiedRoleAssignmentScheduleInstanceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleAssignmentScheduleInstance-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'appScopeId',
                  'directoryScopeId',
                  'principalId',
                  'roleDefinitionId',
                  'assignmentType',
                  'endDateTime',
                  'memberType',
                  'roleAssignmentOriginId',
                  'roleAssignmentScheduleId',
                  'startDateTime',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                  'activatedUsing',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  '*',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                  'activatedUsing',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementDirectoryRoleAssignmentScheduleInstancesUnifiedRoleAssignmentScheduleInstanceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'unifiedRoleAssignmentScheduleInstance-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementDirectoryRoleAssignmentScheduleInstancesUnifiedRoleAssignmentScheduleInstanceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleAssignmentScheduleInstance-id': Schema.String,
            body: MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentScheduleInstancesUnifiedRoleAssignmentScheduleInstanceIdActivatedUsing:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleAssignmentScheduleInstance-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'appScopeId',
                  'directoryScopeId',
                  'principalId',
                  'roleDefinitionId',
                  'endDateTime',
                  'memberType',
                  'roleEligibilityScheduleId',
                  'startDateTime',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentScheduleRequests: t.procedure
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
                'approvalId',
                'approvalId desc',
                'completedDateTime',
                'completedDateTime desc',
                'createdBy',
                'createdBy desc',
                'createdDateTime',
                'createdDateTime desc',
                'customData',
                'customData desc',
                'status',
                'status desc',
                'action',
                'action desc',
                'appScopeId',
                'appScopeId desc',
                'directoryScopeId',
                'directoryScopeId desc',
                'isValidationOnly',
                'isValidationOnly desc',
                'justification',
                'justification desc',
                'principalId',
                'principalId desc',
                'roleDefinitionId',
                'roleDefinitionId desc',
                'scheduleInfo',
                'scheduleInfo desc',
                'targetScheduleId',
                'targetScheduleId desc',
                'ticketInfo',
                'ticketInfo desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'approvalId',
                'completedDateTime',
                'createdBy',
                'createdDateTime',
                'customData',
                'status',
                'action',
                'appScopeId',
                'directoryScopeId',
                'isValidationOnly',
                'justification',
                'principalId',
                'roleDefinitionId',
                'scheduleInfo',
                'targetScheduleId',
                'ticketInfo',
                'activatedUsing',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'targetSchedule',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'activatedUsing',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'targetSchedule',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphUnifiedRoleAssignmentScheduleRequestCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementDirectoryRoleAssignmentScheduleRequests: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentScheduleRequestsCount: t.procedure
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
  getRoleManagementDirectoryRoleAssignmentScheduleRequestsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            on: MicrosoftGraphRoleAssignmentScheduleRequestFilterByCurrentUserOptionsSchema,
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
                  'approvalId',
                  'completedDateTime',
                  'createdBy',
                  'createdDateTime',
                  'customData',
                  'status',
                  'action',
                  'appScopeId',
                  'directoryScopeId',
                  'isValidationOnly',
                  'justification',
                  'principalId',
                  'roleDefinitionId',
                  'scheduleInfo',
                  'targetScheduleId',
                  'ticketInfo',
                  'activatedUsing',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                  'targetSchedule',
                ]),
              ).check(Schema.isUnique()),
            ),
            $orderby: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'id desc',
                  'approvalId',
                  'approvalId desc',
                  'completedDateTime',
                  'completedDateTime desc',
                  'createdBy',
                  'createdBy desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'customData',
                  'customData desc',
                  'status',
                  'status desc',
                  'action',
                  'action desc',
                  'appScopeId',
                  'appScopeId desc',
                  'directoryScopeId',
                  'directoryScopeId desc',
                  'isValidationOnly',
                  'isValidationOnly desc',
                  'justification',
                  'justification desc',
                  'principalId',
                  'principalId desc',
                  'roleDefinitionId',
                  'roleDefinitionId desc',
                  'scheduleInfo',
                  'scheduleInfo desc',
                  'targetScheduleId',
                  'targetScheduleId desc',
                  'ticketInfo',
                  'ticketInfo desc',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          (() => {
            const M0 = BaseCollectionPaginationCountResponseSchema
            const M1 = Schema.Struct({
              value: Schema.optionalKey(
                Schema.Array(
                  Schema.Union([
                    MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema,
                    Schema.NullOr(Schema.Struct({})),
                  ]),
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
  getRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleAssignmentScheduleRequest-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'approvalId',
                  'completedDateTime',
                  'createdBy',
                  'createdDateTime',
                  'customData',
                  'status',
                  'action',
                  'appScopeId',
                  'directoryScopeId',
                  'isValidationOnly',
                  'justification',
                  'principalId',
                  'roleDefinitionId',
                  'scheduleInfo',
                  'targetScheduleId',
                  'ticketInfo',
                  'activatedUsing',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                  'targetSchedule',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  '*',
                  'activatedUsing',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                  'targetSchedule',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'unifiedRoleAssignmentScheduleRequest-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleAssignmentScheduleRequest-id': Schema.String,
            body: MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdActivatedUsing:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleAssignmentScheduleRequest-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'appScopeId',
                  'createdDateTime',
                  'createdUsing',
                  'directoryScopeId',
                  'modifiedDateTime',
                  'principalId',
                  'roleDefinitionId',
                  'status',
                  'memberType',
                  'scheduleInfo',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdAppScope:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleAssignmentScheduleRequest-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'displayName', 'type'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAppScopeSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdDirectoryScope:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleAssignmentScheduleRequest-id': Schema.String,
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
  postRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdMicrosoftGraphCancel:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'unifiedRoleAssignmentScheduleRequest-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdPrincipal:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleAssignmentScheduleRequest-id': Schema.String,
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
  getRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdRoleDefinition:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleAssignmentScheduleRequest-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'description',
                  'displayName',
                  'isBuiltIn',
                  'isEnabled',
                  'resourceScopes',
                  'rolePermissions',
                  'templateId',
                  'version',
                  'inheritsPermissionsFrom',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'inheritsPermissionsFrom'])).check(
                Schema.isUnique(),
              ),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleDefinitionSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdTargetSchedule:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleAssignmentScheduleRequest-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'appScopeId',
                  'createdDateTime',
                  'createdUsing',
                  'directoryScopeId',
                  'modifiedDateTime',
                  'principalId',
                  'roleDefinitionId',
                  'status',
                  'assignmentType',
                  'memberType',
                  'scheduleInfo',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                  'activatedUsing',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  '*',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                  'activatedUsing',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleAssignmentScheduleSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentSchedules: t.procedure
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
                'appScopeId',
                'appScopeId desc',
                'createdDateTime',
                'createdDateTime desc',
                'createdUsing',
                'createdUsing desc',
                'directoryScopeId',
                'directoryScopeId desc',
                'modifiedDateTime',
                'modifiedDateTime desc',
                'principalId',
                'principalId desc',
                'roleDefinitionId',
                'roleDefinitionId desc',
                'status',
                'status desc',
                'assignmentType',
                'assignmentType desc',
                'memberType',
                'memberType desc',
                'scheduleInfo',
                'scheduleInfo desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'appScopeId',
                'createdDateTime',
                'createdUsing',
                'directoryScopeId',
                'modifiedDateTime',
                'principalId',
                'roleDefinitionId',
                'status',
                'assignmentType',
                'memberType',
                'scheduleInfo',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'activatedUsing',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'activatedUsing',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphUnifiedRoleAssignmentScheduleCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementDirectoryRoleAssignmentSchedules: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleAssignmentScheduleSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleAssignmentScheduleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentSchedulesCount: t.procedure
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
  getRoleManagementDirectoryRoleAssignmentSchedulesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            on: MicrosoftGraphRoleAssignmentScheduleFilterByCurrentUserOptionsSchema,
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
                  'appScopeId',
                  'createdDateTime',
                  'createdUsing',
                  'directoryScopeId',
                  'modifiedDateTime',
                  'principalId',
                  'roleDefinitionId',
                  'status',
                  'assignmentType',
                  'memberType',
                  'scheduleInfo',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                  'activatedUsing',
                ]),
              ).check(Schema.isUnique()),
            ),
            $orderby: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'id desc',
                  'appScopeId',
                  'appScopeId desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'createdUsing',
                  'createdUsing desc',
                  'directoryScopeId',
                  'directoryScopeId desc',
                  'modifiedDateTime',
                  'modifiedDateTime desc',
                  'principalId',
                  'principalId desc',
                  'roleDefinitionId',
                  'roleDefinitionId desc',
                  'status',
                  'status desc',
                  'assignmentType',
                  'assignmentType desc',
                  'memberType',
                  'memberType desc',
                  'scheduleInfo',
                  'scheduleInfo desc',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          (() => {
            const M0 = BaseCollectionPaginationCountResponseSchema
            const M1 = Schema.Struct({
              value: Schema.optionalKey(
                Schema.Array(
                  Schema.Union([
                    MicrosoftGraphUnifiedRoleAssignmentScheduleSchema,
                    Schema.NullOr(Schema.Struct({})),
                  ]),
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
  getRoleManagementDirectoryRoleAssignmentSchedulesUnifiedRoleAssignmentScheduleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'unifiedRoleAssignmentSchedule-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'appScopeId',
                'createdDateTime',
                'createdUsing',
                'directoryScopeId',
                'modifiedDateTime',
                'principalId',
                'roleDefinitionId',
                'status',
                'assignmentType',
                'memberType',
                'scheduleInfo',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'activatedUsing',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'activatedUsing',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleAssignmentScheduleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleManagementDirectoryRoleAssignmentSchedulesUnifiedRoleAssignmentScheduleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'unifiedRoleAssignmentSchedule-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleManagementDirectoryRoleAssignmentSchedulesUnifiedRoleAssignmentScheduleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'unifiedRoleAssignmentSchedule-id': Schema.String,
          body: MicrosoftGraphUnifiedRoleAssignmentScheduleSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleAssignmentScheduleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentSchedulesUnifiedRoleAssignmentScheduleIdActivatedUsing:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleAssignmentSchedule-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'appScopeId',
                  'createdDateTime',
                  'createdUsing',
                  'directoryScopeId',
                  'modifiedDateTime',
                  'principalId',
                  'roleDefinitionId',
                  'status',
                  'memberType',
                  'scheduleInfo',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignments: t.procedure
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
                'appScopeId',
                'appScopeId desc',
                'condition',
                'condition desc',
                'directoryScopeId',
                'directoryScopeId desc',
                'principalId',
                'principalId desc',
                'roleDefinitionId',
                'roleDefinitionId desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'appScopeId',
                'condition',
                'directoryScopeId',
                'principalId',
                'roleDefinitionId',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleAssignmentCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementDirectoryRoleAssignments: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleAssignmentSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentsCount: t.procedure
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
  getRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'unifiedRoleAssignment-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'appScopeId',
                'condition',
                'directoryScopeId',
                'principalId',
                'roleDefinitionId',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleAssignmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'unifiedRoleAssignment-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'unifiedRoleAssignment-id': Schema.String,
          body: MicrosoftGraphUnifiedRoleAssignmentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentIdAppScope: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'unifiedRoleAssignment-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'displayName', 'type'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAppScopeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentIdAppScope: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'unifiedRoleAssignment-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentIdAppScope: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'unifiedRoleAssignment-id': Schema.String,
          body: MicrosoftGraphAppScopeSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAppScopeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentIdDirectoryScope: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'unifiedRoleAssignment-id': Schema.String,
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
  getRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentIdPrincipal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'unifiedRoleAssignment-id': Schema.String,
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
  getRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentIdRoleDefinition: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'unifiedRoleAssignment-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'description',
                'displayName',
                'isBuiltIn',
                'isEnabled',
                'resourceScopes',
                'rolePermissions',
                'templateId',
                'version',
                'inheritsPermissionsFrom',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'inheritsPermissionsFrom'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleDefinitionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleDefinitions: t.procedure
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
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'isBuiltIn',
                'isBuiltIn desc',
                'isEnabled',
                'isEnabled desc',
                'resourceScopes',
                'resourceScopes desc',
                'rolePermissions',
                'rolePermissions desc',
                'templateId',
                'templateId desc',
                'version',
                'version desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'description',
                'displayName',
                'isBuiltIn',
                'isEnabled',
                'resourceScopes',
                'rolePermissions',
                'templateId',
                'version',
                'inheritsPermissionsFrom',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'inheritsPermissionsFrom'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleDefinitionCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementDirectoryRoleDefinitions: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleDefinitionSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleDefinitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleDefinitionsCount: t.procedure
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
  getRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'unifiedRoleDefinition-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'description',
                'displayName',
                'isBuiltIn',
                'isEnabled',
                'resourceScopes',
                'rolePermissions',
                'templateId',
                'version',
                'inheritsPermissionsFrom',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'inheritsPermissionsFrom'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleDefinitionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'unifiedRoleDefinition-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'unifiedRoleDefinition-id': Schema.String,
          body: MicrosoftGraphUnifiedRoleDefinitionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleDefinitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFrom:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleDefinition-id': Schema.String,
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
                  'description',
                  'description desc',
                  'displayName',
                  'displayName desc',
                  'isBuiltIn',
                  'isBuiltIn desc',
                  'isEnabled',
                  'isEnabled desc',
                  'resourceScopes',
                  'resourceScopes desc',
                  'rolePermissions',
                  'rolePermissions desc',
                  'templateId',
                  'templateId desc',
                  'version',
                  'version desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'description',
                  'displayName',
                  'isBuiltIn',
                  'isEnabled',
                  'resourceScopes',
                  'rolePermissions',
                  'templateId',
                  'version',
                  'inheritsPermissionsFrom',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'inheritsPermissionsFrom'])).check(
                Schema.isUnique(),
              ),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleDefinitionCollectionResponseSchema),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFrom:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleDefinition-id': Schema.String,
            body: MicrosoftGraphUnifiedRoleDefinitionSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleDefinitionSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFromCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleDefinition-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFromUnifiedRoleDefinitionId1:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleDefinition-id': Schema.String,
            'unifiedRoleDefinition-id1': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'description',
                  'displayName',
                  'isBuiltIn',
                  'isEnabled',
                  'resourceScopes',
                  'rolePermissions',
                  'templateId',
                  'version',
                  'inheritsPermissionsFrom',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'inheritsPermissionsFrom'])).check(
                Schema.isUnique(),
              ),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleDefinitionSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFromUnifiedRoleDefinitionId1:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleDefinition-id': Schema.String,
            'unifiedRoleDefinition-id1': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFromUnifiedRoleDefinitionId1:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleDefinition-id': Schema.String,
            'unifiedRoleDefinition-id1': Schema.String,
            body: MicrosoftGraphUnifiedRoleDefinitionSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleDefinitionSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleEligibilityScheduleInstances: t.procedure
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
                'appScopeId',
                'appScopeId desc',
                'directoryScopeId',
                'directoryScopeId desc',
                'principalId',
                'principalId desc',
                'roleDefinitionId',
                'roleDefinitionId desc',
                'endDateTime',
                'endDateTime desc',
                'memberType',
                'memberType desc',
                'roleEligibilityScheduleId',
                'roleEligibilityScheduleId desc',
                'startDateTime',
                'startDateTime desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'appScopeId',
                'directoryScopeId',
                'principalId',
                'roleDefinitionId',
                'endDateTime',
                'memberType',
                'roleEligibilityScheduleId',
                'startDateTime',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementDirectoryRoleEligibilityScheduleInstances: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleEligibilityScheduleInstancesCount: t.procedure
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
  getRoleManagementDirectoryRoleEligibilityScheduleInstancesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            on: MicrosoftGraphRoleEligibilityScheduleInstanceFilterByCurrentUserOptionsSchema,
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
                  'appScopeId',
                  'directoryScopeId',
                  'principalId',
                  'roleDefinitionId',
                  'endDateTime',
                  'memberType',
                  'roleEligibilityScheduleId',
                  'startDateTime',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                ]),
              ).check(Schema.isUnique()),
            ),
            $orderby: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'id desc',
                  'appScopeId',
                  'appScopeId desc',
                  'directoryScopeId',
                  'directoryScopeId desc',
                  'principalId',
                  'principalId desc',
                  'roleDefinitionId',
                  'roleDefinitionId desc',
                  'endDateTime',
                  'endDateTime desc',
                  'memberType',
                  'memberType desc',
                  'roleEligibilityScheduleId',
                  'roleEligibilityScheduleId desc',
                  'startDateTime',
                  'startDateTime desc',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          (() => {
            const M0 = BaseCollectionPaginationCountResponseSchema
            const M1 = Schema.Struct({
              value: Schema.optionalKey(
                Schema.Array(
                  Schema.Union([
                    MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema,
                    Schema.NullOr(Schema.Struct({})),
                  ]),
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
  getRoleManagementDirectoryRoleEligibilityScheduleInstancesUnifiedRoleEligibilityScheduleInstanceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleEligibilityScheduleInstance-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'appScopeId',
                  'directoryScopeId',
                  'principalId',
                  'roleDefinitionId',
                  'endDateTime',
                  'memberType',
                  'roleEligibilityScheduleId',
                  'startDateTime',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementDirectoryRoleEligibilityScheduleInstancesUnifiedRoleEligibilityScheduleInstanceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'unifiedRoleEligibilityScheduleInstance-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementDirectoryRoleEligibilityScheduleInstancesUnifiedRoleEligibilityScheduleInstanceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleEligibilityScheduleInstance-id': Schema.String,
            body: MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleEligibilityScheduleRequests: t.procedure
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
                'approvalId',
                'approvalId desc',
                'completedDateTime',
                'completedDateTime desc',
                'createdBy',
                'createdBy desc',
                'createdDateTime',
                'createdDateTime desc',
                'customData',
                'customData desc',
                'status',
                'status desc',
                'action',
                'action desc',
                'appScopeId',
                'appScopeId desc',
                'directoryScopeId',
                'directoryScopeId desc',
                'isValidationOnly',
                'isValidationOnly desc',
                'justification',
                'justification desc',
                'principalId',
                'principalId desc',
                'roleDefinitionId',
                'roleDefinitionId desc',
                'scheduleInfo',
                'scheduleInfo desc',
                'targetScheduleId',
                'targetScheduleId desc',
                'ticketInfo',
                'ticketInfo desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'approvalId',
                'completedDateTime',
                'createdBy',
                'createdDateTime',
                'customData',
                'status',
                'action',
                'appScopeId',
                'directoryScopeId',
                'isValidationOnly',
                'justification',
                'principalId',
                'roleDefinitionId',
                'scheduleInfo',
                'targetScheduleId',
                'ticketInfo',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'targetSchedule',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'targetSchedule',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphUnifiedRoleEligibilityScheduleRequestCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementDirectoryRoleEligibilityScheduleRequests: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleEligibilityScheduleRequestsCount: t.procedure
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
  getRoleManagementDirectoryRoleEligibilityScheduleRequestsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            on: MicrosoftGraphRoleEligibilityScheduleRequestFilterByCurrentUserOptionsSchema,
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
                  'approvalId',
                  'completedDateTime',
                  'createdBy',
                  'createdDateTime',
                  'customData',
                  'status',
                  'action',
                  'appScopeId',
                  'directoryScopeId',
                  'isValidationOnly',
                  'justification',
                  'principalId',
                  'roleDefinitionId',
                  'scheduleInfo',
                  'targetScheduleId',
                  'ticketInfo',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                  'targetSchedule',
                ]),
              ).check(Schema.isUnique()),
            ),
            $orderby: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'id desc',
                  'approvalId',
                  'approvalId desc',
                  'completedDateTime',
                  'completedDateTime desc',
                  'createdBy',
                  'createdBy desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'customData',
                  'customData desc',
                  'status',
                  'status desc',
                  'action',
                  'action desc',
                  'appScopeId',
                  'appScopeId desc',
                  'directoryScopeId',
                  'directoryScopeId desc',
                  'isValidationOnly',
                  'isValidationOnly desc',
                  'justification',
                  'justification desc',
                  'principalId',
                  'principalId desc',
                  'roleDefinitionId',
                  'roleDefinitionId desc',
                  'scheduleInfo',
                  'scheduleInfo desc',
                  'targetScheduleId',
                  'targetScheduleId desc',
                  'ticketInfo',
                  'ticketInfo desc',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          (() => {
            const M0 = BaseCollectionPaginationCountResponseSchema
            const M1 = Schema.Struct({
              value: Schema.optionalKey(
                Schema.Array(
                  Schema.Union([
                    MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema,
                    Schema.NullOr(Schema.Struct({})),
                  ]),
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
  getRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleEligibilityScheduleRequest-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'approvalId',
                  'completedDateTime',
                  'createdBy',
                  'createdDateTime',
                  'customData',
                  'status',
                  'action',
                  'appScopeId',
                  'directoryScopeId',
                  'isValidationOnly',
                  'justification',
                  'principalId',
                  'roleDefinitionId',
                  'scheduleInfo',
                  'targetScheduleId',
                  'ticketInfo',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                  'targetSchedule',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  '*',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                  'targetSchedule',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'unifiedRoleEligibilityScheduleRequest-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleEligibilityScheduleRequest-id': Schema.String,
            body: MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdAppScope:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleEligibilityScheduleRequest-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'displayName', 'type'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAppScopeSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdDirectoryScope:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleEligibilityScheduleRequest-id': Schema.String,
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
  postRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdMicrosoftGraphCancel:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'unifiedRoleEligibilityScheduleRequest-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdPrincipal:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleEligibilityScheduleRequest-id': Schema.String,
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
  getRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdRoleDefinition:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleEligibilityScheduleRequest-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'description',
                  'displayName',
                  'isBuiltIn',
                  'isEnabled',
                  'resourceScopes',
                  'rolePermissions',
                  'templateId',
                  'version',
                  'inheritsPermissionsFrom',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'inheritsPermissionsFrom'])).check(
                Schema.isUnique(),
              ),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleDefinitionSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdTargetSchedule:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleEligibilityScheduleRequest-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'appScopeId',
                  'createdDateTime',
                  'createdUsing',
                  'directoryScopeId',
                  'modifiedDateTime',
                  'principalId',
                  'roleDefinitionId',
                  'status',
                  'memberType',
                  'scheduleInfo',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleEligibilitySchedules: t.procedure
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
                'appScopeId',
                'appScopeId desc',
                'createdDateTime',
                'createdDateTime desc',
                'createdUsing',
                'createdUsing desc',
                'directoryScopeId',
                'directoryScopeId desc',
                'modifiedDateTime',
                'modifiedDateTime desc',
                'principalId',
                'principalId desc',
                'roleDefinitionId',
                'roleDefinitionId desc',
                'status',
                'status desc',
                'memberType',
                'memberType desc',
                'scheduleInfo',
                'scheduleInfo desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'appScopeId',
                'createdDateTime',
                'createdUsing',
                'directoryScopeId',
                'modifiedDateTime',
                'principalId',
                'roleDefinitionId',
                'status',
                'memberType',
                'scheduleInfo',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphUnifiedRoleEligibilityScheduleCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementDirectoryRoleEligibilitySchedules: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleEligibilitySchedulesCount: t.procedure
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
  getRoleManagementDirectoryRoleEligibilitySchedulesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            on: MicrosoftGraphRoleEligibilityScheduleFilterByCurrentUserOptionsSchema,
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
                  'appScopeId',
                  'createdDateTime',
                  'createdUsing',
                  'directoryScopeId',
                  'modifiedDateTime',
                  'principalId',
                  'roleDefinitionId',
                  'status',
                  'memberType',
                  'scheduleInfo',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                ]),
              ).check(Schema.isUnique()),
            ),
            $orderby: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'id desc',
                  'appScopeId',
                  'appScopeId desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'createdUsing',
                  'createdUsing desc',
                  'directoryScopeId',
                  'directoryScopeId desc',
                  'modifiedDateTime',
                  'modifiedDateTime desc',
                  'principalId',
                  'principalId desc',
                  'roleDefinitionId',
                  'roleDefinitionId desc',
                  'status',
                  'status desc',
                  'memberType',
                  'memberType desc',
                  'scheduleInfo',
                  'scheduleInfo desc',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          (() => {
            const M0 = BaseCollectionPaginationCountResponseSchema
            const M1 = Schema.Struct({
              value: Schema.optionalKey(
                Schema.Array(
                  Schema.Union([
                    MicrosoftGraphUnifiedRoleEligibilityScheduleSchema,
                    Schema.NullOr(Schema.Struct({})),
                  ]),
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
  getRoleManagementDirectoryRoleEligibilitySchedulesUnifiedRoleEligibilityScheduleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'unifiedRoleEligibilitySchedule-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'appScopeId',
                'createdDateTime',
                'createdUsing',
                'directoryScopeId',
                'modifiedDateTime',
                'principalId',
                'roleDefinitionId',
                'status',
                'memberType',
                'scheduleInfo',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleManagementDirectoryRoleEligibilitySchedulesUnifiedRoleEligibilityScheduleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'unifiedRoleEligibilitySchedule-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleManagementDirectoryRoleEligibilitySchedulesUnifiedRoleEligibilityScheduleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'unifiedRoleEligibilitySchedule-id': Schema.String,
          body: MicrosoftGraphUnifiedRoleEligibilityScheduleSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagement: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'roleAssignments',
                'roleDefinitions',
                'roleAssignmentScheduleInstances',
                'roleAssignmentScheduleRequests',
                'roleAssignmentSchedules',
                'roleEligibilityScheduleInstances',
                'roleEligibilityScheduleRequests',
                'roleEligibilitySchedules',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'roleAssignments',
                'roleDefinitions',
                'roleAssignmentScheduleInstances',
                'roleAssignmentScheduleRequests',
                'roleAssignmentSchedules',
                'roleEligibilityScheduleInstances',
                'roleEligibilityScheduleRequests',
                'roleEligibilitySchedules',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphRbacApplicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleManagementEntitlementManagement: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchRoleManagementEntitlementManagement: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphRbacApplicationSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphRbacApplicationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleInstances: t.procedure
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
                'appScopeId',
                'appScopeId desc',
                'directoryScopeId',
                'directoryScopeId desc',
                'principalId',
                'principalId desc',
                'roleDefinitionId',
                'roleDefinitionId desc',
                'assignmentType',
                'assignmentType desc',
                'endDateTime',
                'endDateTime desc',
                'memberType',
                'memberType desc',
                'roleAssignmentOriginId',
                'roleAssignmentOriginId desc',
                'roleAssignmentScheduleId',
                'roleAssignmentScheduleId desc',
                'startDateTime',
                'startDateTime desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'appScopeId',
                'directoryScopeId',
                'principalId',
                'roleDefinitionId',
                'assignmentType',
                'endDateTime',
                'memberType',
                'roleAssignmentOriginId',
                'roleAssignmentScheduleId',
                'startDateTime',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'activatedUsing',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'activatedUsing',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementEntitlementManagementRoleAssignmentScheduleInstances: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleInstancesCount: t.procedure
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
  getRoleManagementEntitlementManagementRoleAssignmentScheduleInstancesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            on: MicrosoftGraphRoleAssignmentScheduleInstanceFilterByCurrentUserOptionsSchema,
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
                  'appScopeId',
                  'directoryScopeId',
                  'principalId',
                  'roleDefinitionId',
                  'assignmentType',
                  'endDateTime',
                  'memberType',
                  'roleAssignmentOriginId',
                  'roleAssignmentScheduleId',
                  'startDateTime',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                  'activatedUsing',
                ]),
              ).check(Schema.isUnique()),
            ),
            $orderby: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'id desc',
                  'appScopeId',
                  'appScopeId desc',
                  'directoryScopeId',
                  'directoryScopeId desc',
                  'principalId',
                  'principalId desc',
                  'roleDefinitionId',
                  'roleDefinitionId desc',
                  'assignmentType',
                  'assignmentType desc',
                  'endDateTime',
                  'endDateTime desc',
                  'memberType',
                  'memberType desc',
                  'roleAssignmentOriginId',
                  'roleAssignmentOriginId desc',
                  'roleAssignmentScheduleId',
                  'roleAssignmentScheduleId desc',
                  'startDateTime',
                  'startDateTime desc',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          (() => {
            const M0 = BaseCollectionPaginationCountResponseSchema
            const M1 = Schema.Struct({
              value: Schema.optionalKey(
                Schema.Array(
                  Schema.Union([
                    MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema,
                    Schema.NullOr(Schema.Struct({})),
                  ]),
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
  getRoleManagementEntitlementManagementRoleAssignmentScheduleInstancesUnifiedRoleAssignmentScheduleInstanceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleAssignmentScheduleInstance-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'appScopeId',
                  'directoryScopeId',
                  'principalId',
                  'roleDefinitionId',
                  'assignmentType',
                  'endDateTime',
                  'memberType',
                  'roleAssignmentOriginId',
                  'roleAssignmentScheduleId',
                  'startDateTime',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                  'activatedUsing',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  '*',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                  'activatedUsing',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementEntitlementManagementRoleAssignmentScheduleInstancesUnifiedRoleAssignmentScheduleInstanceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'unifiedRoleAssignmentScheduleInstance-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementEntitlementManagementRoleAssignmentScheduleInstancesUnifiedRoleAssignmentScheduleInstanceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleAssignmentScheduleInstance-id': Schema.String,
            body: MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleInstancesUnifiedRoleAssignmentScheduleInstanceIdActivatedUsing:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleAssignmentScheduleInstance-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'appScopeId',
                  'directoryScopeId',
                  'principalId',
                  'roleDefinitionId',
                  'endDateTime',
                  'memberType',
                  'roleEligibilityScheduleId',
                  'startDateTime',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleRequests: t.procedure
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
                'approvalId',
                'approvalId desc',
                'completedDateTime',
                'completedDateTime desc',
                'createdBy',
                'createdBy desc',
                'createdDateTime',
                'createdDateTime desc',
                'customData',
                'customData desc',
                'status',
                'status desc',
                'action',
                'action desc',
                'appScopeId',
                'appScopeId desc',
                'directoryScopeId',
                'directoryScopeId desc',
                'isValidationOnly',
                'isValidationOnly desc',
                'justification',
                'justification desc',
                'principalId',
                'principalId desc',
                'roleDefinitionId',
                'roleDefinitionId desc',
                'scheduleInfo',
                'scheduleInfo desc',
                'targetScheduleId',
                'targetScheduleId desc',
                'ticketInfo',
                'ticketInfo desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'approvalId',
                'completedDateTime',
                'createdBy',
                'createdDateTime',
                'customData',
                'status',
                'action',
                'appScopeId',
                'directoryScopeId',
                'isValidationOnly',
                'justification',
                'principalId',
                'roleDefinitionId',
                'scheduleInfo',
                'targetScheduleId',
                'ticketInfo',
                'activatedUsing',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'targetSchedule',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'activatedUsing',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'targetSchedule',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphUnifiedRoleAssignmentScheduleRequestCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementEntitlementManagementRoleAssignmentScheduleRequests: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsCount: t.procedure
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
  getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            on: MicrosoftGraphRoleAssignmentScheduleRequestFilterByCurrentUserOptionsSchema,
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
                  'approvalId',
                  'completedDateTime',
                  'createdBy',
                  'createdDateTime',
                  'customData',
                  'status',
                  'action',
                  'appScopeId',
                  'directoryScopeId',
                  'isValidationOnly',
                  'justification',
                  'principalId',
                  'roleDefinitionId',
                  'scheduleInfo',
                  'targetScheduleId',
                  'ticketInfo',
                  'activatedUsing',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                  'targetSchedule',
                ]),
              ).check(Schema.isUnique()),
            ),
            $orderby: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'id desc',
                  'approvalId',
                  'approvalId desc',
                  'completedDateTime',
                  'completedDateTime desc',
                  'createdBy',
                  'createdBy desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'customData',
                  'customData desc',
                  'status',
                  'status desc',
                  'action',
                  'action desc',
                  'appScopeId',
                  'appScopeId desc',
                  'directoryScopeId',
                  'directoryScopeId desc',
                  'isValidationOnly',
                  'isValidationOnly desc',
                  'justification',
                  'justification desc',
                  'principalId',
                  'principalId desc',
                  'roleDefinitionId',
                  'roleDefinitionId desc',
                  'scheduleInfo',
                  'scheduleInfo desc',
                  'targetScheduleId',
                  'targetScheduleId desc',
                  'ticketInfo',
                  'ticketInfo desc',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          (() => {
            const M0 = BaseCollectionPaginationCountResponseSchema
            const M1 = Schema.Struct({
              value: Schema.optionalKey(
                Schema.Array(
                  Schema.Union([
                    MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema,
                    Schema.NullOr(Schema.Struct({})),
                  ]),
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
  getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleAssignmentScheduleRequest-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'approvalId',
                  'completedDateTime',
                  'createdBy',
                  'createdDateTime',
                  'customData',
                  'status',
                  'action',
                  'appScopeId',
                  'directoryScopeId',
                  'isValidationOnly',
                  'justification',
                  'principalId',
                  'roleDefinitionId',
                  'scheduleInfo',
                  'targetScheduleId',
                  'ticketInfo',
                  'activatedUsing',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                  'targetSchedule',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  '*',
                  'activatedUsing',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                  'targetSchedule',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'unifiedRoleAssignmentScheduleRequest-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleAssignmentScheduleRequest-id': Schema.String,
            body: MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdActivatedUsing:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleAssignmentScheduleRequest-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'appScopeId',
                  'createdDateTime',
                  'createdUsing',
                  'directoryScopeId',
                  'modifiedDateTime',
                  'principalId',
                  'roleDefinitionId',
                  'status',
                  'memberType',
                  'scheduleInfo',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdAppScope:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleAssignmentScheduleRequest-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'displayName', 'type'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAppScopeSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdDirectoryScope:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleAssignmentScheduleRequest-id': Schema.String,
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
  postRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdMicrosoftGraphCancel:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'unifiedRoleAssignmentScheduleRequest-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdPrincipal:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleAssignmentScheduleRequest-id': Schema.String,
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
  getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdRoleDefinition:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleAssignmentScheduleRequest-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'description',
                  'displayName',
                  'isBuiltIn',
                  'isEnabled',
                  'resourceScopes',
                  'rolePermissions',
                  'templateId',
                  'version',
                  'inheritsPermissionsFrom',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'inheritsPermissionsFrom'])).check(
                Schema.isUnique(),
              ),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleDefinitionSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdTargetSchedule:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleAssignmentScheduleRequest-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'appScopeId',
                  'createdDateTime',
                  'createdUsing',
                  'directoryScopeId',
                  'modifiedDateTime',
                  'principalId',
                  'roleDefinitionId',
                  'status',
                  'assignmentType',
                  'memberType',
                  'scheduleInfo',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                  'activatedUsing',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  '*',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                  'activatedUsing',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleAssignmentScheduleSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentSchedules: t.procedure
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
                'appScopeId',
                'appScopeId desc',
                'createdDateTime',
                'createdDateTime desc',
                'createdUsing',
                'createdUsing desc',
                'directoryScopeId',
                'directoryScopeId desc',
                'modifiedDateTime',
                'modifiedDateTime desc',
                'principalId',
                'principalId desc',
                'roleDefinitionId',
                'roleDefinitionId desc',
                'status',
                'status desc',
                'assignmentType',
                'assignmentType desc',
                'memberType',
                'memberType desc',
                'scheduleInfo',
                'scheduleInfo desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'appScopeId',
                'createdDateTime',
                'createdUsing',
                'directoryScopeId',
                'modifiedDateTime',
                'principalId',
                'roleDefinitionId',
                'status',
                'assignmentType',
                'memberType',
                'scheduleInfo',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'activatedUsing',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'activatedUsing',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphUnifiedRoleAssignmentScheduleCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementEntitlementManagementRoleAssignmentSchedules: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleAssignmentScheduleSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleAssignmentScheduleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleAssignmentSchedulesCount: t.procedure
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
  getRoleManagementEntitlementManagementRoleAssignmentSchedulesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            on: MicrosoftGraphRoleAssignmentScheduleFilterByCurrentUserOptionsSchema,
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
                  'appScopeId',
                  'createdDateTime',
                  'createdUsing',
                  'directoryScopeId',
                  'modifiedDateTime',
                  'principalId',
                  'roleDefinitionId',
                  'status',
                  'assignmentType',
                  'memberType',
                  'scheduleInfo',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                  'activatedUsing',
                ]),
              ).check(Schema.isUnique()),
            ),
            $orderby: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'id desc',
                  'appScopeId',
                  'appScopeId desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'createdUsing',
                  'createdUsing desc',
                  'directoryScopeId',
                  'directoryScopeId desc',
                  'modifiedDateTime',
                  'modifiedDateTime desc',
                  'principalId',
                  'principalId desc',
                  'roleDefinitionId',
                  'roleDefinitionId desc',
                  'status',
                  'status desc',
                  'assignmentType',
                  'assignmentType desc',
                  'memberType',
                  'memberType desc',
                  'scheduleInfo',
                  'scheduleInfo desc',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          (() => {
            const M0 = BaseCollectionPaginationCountResponseSchema
            const M1 = Schema.Struct({
              value: Schema.optionalKey(
                Schema.Array(
                  Schema.Union([
                    MicrosoftGraphUnifiedRoleAssignmentScheduleSchema,
                    Schema.NullOr(Schema.Struct({})),
                  ]),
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
  getRoleManagementEntitlementManagementRoleAssignmentSchedulesUnifiedRoleAssignmentScheduleId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleAssignmentSchedule-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'appScopeId',
                  'createdDateTime',
                  'createdUsing',
                  'directoryScopeId',
                  'modifiedDateTime',
                  'principalId',
                  'roleDefinitionId',
                  'status',
                  'assignmentType',
                  'memberType',
                  'scheduleInfo',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                  'activatedUsing',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  '*',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                  'activatedUsing',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleAssignmentScheduleSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementEntitlementManagementRoleAssignmentSchedulesUnifiedRoleAssignmentScheduleId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'unifiedRoleAssignmentSchedule-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementEntitlementManagementRoleAssignmentSchedulesUnifiedRoleAssignmentScheduleId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleAssignmentSchedule-id': Schema.String,
            body: MicrosoftGraphUnifiedRoleAssignmentScheduleSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleAssignmentScheduleSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentSchedulesUnifiedRoleAssignmentScheduleIdActivatedUsing:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleAssignmentSchedule-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'appScopeId',
                  'createdDateTime',
                  'createdUsing',
                  'directoryScopeId',
                  'modifiedDateTime',
                  'principalId',
                  'roleDefinitionId',
                  'status',
                  'memberType',
                  'scheduleInfo',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignments: t.procedure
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
                'appScopeId',
                'appScopeId desc',
                'condition',
                'condition desc',
                'directoryScopeId',
                'directoryScopeId desc',
                'principalId',
                'principalId desc',
                'roleDefinitionId',
                'roleDefinitionId desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'appScopeId',
                'condition',
                'directoryScopeId',
                'principalId',
                'roleDefinitionId',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleAssignmentCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementEntitlementManagementRoleAssignments: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleAssignmentSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleAssignmentsCount: t.procedure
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
  getRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'unifiedRoleAssignment-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'appScopeId',
                'condition',
                'directoryScopeId',
                'principalId',
                'roleDefinitionId',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleAssignmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'unifiedRoleAssignment-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'unifiedRoleAssignment-id': Schema.String,
          body: MicrosoftGraphUnifiedRoleAssignmentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentIdAppScope: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'unifiedRoleAssignment-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'displayName', 'type'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAppScopeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentIdAppScope:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(Schema.Struct({ 'unifiedRoleAssignment-id': Schema.String })),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentIdAppScope:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleAssignment-id': Schema.String,
            body: MicrosoftGraphAppScopeSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAppScopeSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentIdDirectoryScope:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleAssignment-id': Schema.String,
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
  getRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentIdPrincipal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'unifiedRoleAssignment-id': Schema.String,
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
  getRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentIdRoleDefinition:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleAssignment-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'description',
                  'displayName',
                  'isBuiltIn',
                  'isEnabled',
                  'resourceScopes',
                  'rolePermissions',
                  'templateId',
                  'version',
                  'inheritsPermissionsFrom',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'inheritsPermissionsFrom'])).check(
                Schema.isUnique(),
              ),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleDefinitionSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleDefinitions: t.procedure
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
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'isBuiltIn',
                'isBuiltIn desc',
                'isEnabled',
                'isEnabled desc',
                'resourceScopes',
                'resourceScopes desc',
                'rolePermissions',
                'rolePermissions desc',
                'templateId',
                'templateId desc',
                'version',
                'version desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'description',
                'displayName',
                'isBuiltIn',
                'isEnabled',
                'resourceScopes',
                'rolePermissions',
                'templateId',
                'version',
                'inheritsPermissionsFrom',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'inheritsPermissionsFrom'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleDefinitionCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementEntitlementManagementRoleDefinitions: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleDefinitionSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleDefinitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleDefinitionsCount: t.procedure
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
  getRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'unifiedRoleDefinition-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'description',
                'displayName',
                'isBuiltIn',
                'isEnabled',
                'resourceScopes',
                'rolePermissions',
                'templateId',
                'version',
                'inheritsPermissionsFrom',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'inheritsPermissionsFrom'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleDefinitionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'unifiedRoleDefinition-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'unifiedRoleDefinition-id': Schema.String,
          body: MicrosoftGraphUnifiedRoleDefinitionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleDefinitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFrom:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleDefinition-id': Schema.String,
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
                  'description',
                  'description desc',
                  'displayName',
                  'displayName desc',
                  'isBuiltIn',
                  'isBuiltIn desc',
                  'isEnabled',
                  'isEnabled desc',
                  'resourceScopes',
                  'resourceScopes desc',
                  'rolePermissions',
                  'rolePermissions desc',
                  'templateId',
                  'templateId desc',
                  'version',
                  'version desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'description',
                  'displayName',
                  'isBuiltIn',
                  'isEnabled',
                  'resourceScopes',
                  'rolePermissions',
                  'templateId',
                  'version',
                  'inheritsPermissionsFrom',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'inheritsPermissionsFrom'])).check(
                Schema.isUnique(),
              ),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleDefinitionCollectionResponseSchema),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFrom:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleDefinition-id': Schema.String,
            body: MicrosoftGraphUnifiedRoleDefinitionSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleDefinitionSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFromCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleDefinition-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFromUnifiedRoleDefinitionId1:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleDefinition-id': Schema.String,
            'unifiedRoleDefinition-id1': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'description',
                  'displayName',
                  'isBuiltIn',
                  'isEnabled',
                  'resourceScopes',
                  'rolePermissions',
                  'templateId',
                  'version',
                  'inheritsPermissionsFrom',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'inheritsPermissionsFrom'])).check(
                Schema.isUnique(),
              ),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleDefinitionSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFromUnifiedRoleDefinitionId1:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleDefinition-id': Schema.String,
            'unifiedRoleDefinition-id1': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFromUnifiedRoleDefinitionId1:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleDefinition-id': Schema.String,
            'unifiedRoleDefinition-id1': Schema.String,
            body: MicrosoftGraphUnifiedRoleDefinitionSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleDefinitionSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleInstances: t.procedure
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
                'appScopeId',
                'appScopeId desc',
                'directoryScopeId',
                'directoryScopeId desc',
                'principalId',
                'principalId desc',
                'roleDefinitionId',
                'roleDefinitionId desc',
                'endDateTime',
                'endDateTime desc',
                'memberType',
                'memberType desc',
                'roleEligibilityScheduleId',
                'roleEligibilityScheduleId desc',
                'startDateTime',
                'startDateTime desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'appScopeId',
                'directoryScopeId',
                'principalId',
                'roleDefinitionId',
                'endDateTime',
                'memberType',
                'roleEligibilityScheduleId',
                'startDateTime',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementEntitlementManagementRoleEligibilityScheduleInstances: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleInstancesCount: t.procedure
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
  getRoleManagementEntitlementManagementRoleEligibilityScheduleInstancesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            on: MicrosoftGraphRoleEligibilityScheduleInstanceFilterByCurrentUserOptionsSchema,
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
                  'appScopeId',
                  'directoryScopeId',
                  'principalId',
                  'roleDefinitionId',
                  'endDateTime',
                  'memberType',
                  'roleEligibilityScheduleId',
                  'startDateTime',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                ]),
              ).check(Schema.isUnique()),
            ),
            $orderby: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'id desc',
                  'appScopeId',
                  'appScopeId desc',
                  'directoryScopeId',
                  'directoryScopeId desc',
                  'principalId',
                  'principalId desc',
                  'roleDefinitionId',
                  'roleDefinitionId desc',
                  'endDateTime',
                  'endDateTime desc',
                  'memberType',
                  'memberType desc',
                  'roleEligibilityScheduleId',
                  'roleEligibilityScheduleId desc',
                  'startDateTime',
                  'startDateTime desc',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          (() => {
            const M0 = BaseCollectionPaginationCountResponseSchema
            const M1 = Schema.Struct({
              value: Schema.optionalKey(
                Schema.Array(
                  Schema.Union([
                    MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema,
                    Schema.NullOr(Schema.Struct({})),
                  ]),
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
  getRoleManagementEntitlementManagementRoleEligibilityScheduleInstancesUnifiedRoleEligibilityScheduleInstanceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleEligibilityScheduleInstance-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'appScopeId',
                  'directoryScopeId',
                  'principalId',
                  'roleDefinitionId',
                  'endDateTime',
                  'memberType',
                  'roleEligibilityScheduleId',
                  'startDateTime',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementEntitlementManagementRoleEligibilityScheduleInstancesUnifiedRoleEligibilityScheduleInstanceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'unifiedRoleEligibilityScheduleInstance-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementEntitlementManagementRoleEligibilityScheduleInstancesUnifiedRoleEligibilityScheduleInstanceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleEligibilityScheduleInstance-id': Schema.String,
            body: MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleRequests: t.procedure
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
                'approvalId',
                'approvalId desc',
                'completedDateTime',
                'completedDateTime desc',
                'createdBy',
                'createdBy desc',
                'createdDateTime',
                'createdDateTime desc',
                'customData',
                'customData desc',
                'status',
                'status desc',
                'action',
                'action desc',
                'appScopeId',
                'appScopeId desc',
                'directoryScopeId',
                'directoryScopeId desc',
                'isValidationOnly',
                'isValidationOnly desc',
                'justification',
                'justification desc',
                'principalId',
                'principalId desc',
                'roleDefinitionId',
                'roleDefinitionId desc',
                'scheduleInfo',
                'scheduleInfo desc',
                'targetScheduleId',
                'targetScheduleId desc',
                'ticketInfo',
                'ticketInfo desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'approvalId',
                'completedDateTime',
                'createdBy',
                'createdDateTime',
                'customData',
                'status',
                'action',
                'appScopeId',
                'directoryScopeId',
                'isValidationOnly',
                'justification',
                'principalId',
                'roleDefinitionId',
                'scheduleInfo',
                'targetScheduleId',
                'ticketInfo',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'targetSchedule',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'targetSchedule',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphUnifiedRoleEligibilityScheduleRequestCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementEntitlementManagementRoleEligibilityScheduleRequests: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsCount: t.procedure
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
  getRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            on: MicrosoftGraphRoleEligibilityScheduleRequestFilterByCurrentUserOptionsSchema,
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
                  'approvalId',
                  'completedDateTime',
                  'createdBy',
                  'createdDateTime',
                  'customData',
                  'status',
                  'action',
                  'appScopeId',
                  'directoryScopeId',
                  'isValidationOnly',
                  'justification',
                  'principalId',
                  'roleDefinitionId',
                  'scheduleInfo',
                  'targetScheduleId',
                  'ticketInfo',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                  'targetSchedule',
                ]),
              ).check(Schema.isUnique()),
            ),
            $orderby: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'id desc',
                  'approvalId',
                  'approvalId desc',
                  'completedDateTime',
                  'completedDateTime desc',
                  'createdBy',
                  'createdBy desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'customData',
                  'customData desc',
                  'status',
                  'status desc',
                  'action',
                  'action desc',
                  'appScopeId',
                  'appScopeId desc',
                  'directoryScopeId',
                  'directoryScopeId desc',
                  'isValidationOnly',
                  'isValidationOnly desc',
                  'justification',
                  'justification desc',
                  'principalId',
                  'principalId desc',
                  'roleDefinitionId',
                  'roleDefinitionId desc',
                  'scheduleInfo',
                  'scheduleInfo desc',
                  'targetScheduleId',
                  'targetScheduleId desc',
                  'ticketInfo',
                  'ticketInfo desc',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          (() => {
            const M0 = BaseCollectionPaginationCountResponseSchema
            const M1 = Schema.Struct({
              value: Schema.optionalKey(
                Schema.Array(
                  Schema.Union([
                    MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema,
                    Schema.NullOr(Schema.Struct({})),
                  ]),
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
  getRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleEligibilityScheduleRequest-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'approvalId',
                  'completedDateTime',
                  'createdBy',
                  'createdDateTime',
                  'customData',
                  'status',
                  'action',
                  'appScopeId',
                  'directoryScopeId',
                  'isValidationOnly',
                  'justification',
                  'principalId',
                  'roleDefinitionId',
                  'scheduleInfo',
                  'targetScheduleId',
                  'ticketInfo',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                  'targetSchedule',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  '*',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                  'targetSchedule',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'unifiedRoleEligibilityScheduleRequest-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleEligibilityScheduleRequest-id': Schema.String,
            body: MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdAppScope:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleEligibilityScheduleRequest-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'displayName', 'type'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAppScopeSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdDirectoryScope:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleEligibilityScheduleRequest-id': Schema.String,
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
  postRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdMicrosoftGraphCancel:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'unifiedRoleEligibilityScheduleRequest-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdPrincipal:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleEligibilityScheduleRequest-id': Schema.String,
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
  getRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdRoleDefinition:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleEligibilityScheduleRequest-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'description',
                  'displayName',
                  'isBuiltIn',
                  'isEnabled',
                  'resourceScopes',
                  'rolePermissions',
                  'templateId',
                  'version',
                  'inheritsPermissionsFrom',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'inheritsPermissionsFrom'])).check(
                Schema.isUnique(),
              ),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleDefinitionSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdTargetSchedule:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleEligibilityScheduleRequest-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'appScopeId',
                  'createdDateTime',
                  'createdUsing',
                  'directoryScopeId',
                  'modifiedDateTime',
                  'principalId',
                  'roleDefinitionId',
                  'status',
                  'memberType',
                  'scheduleInfo',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleEligibilitySchedules: t.procedure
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
                'appScopeId',
                'appScopeId desc',
                'createdDateTime',
                'createdDateTime desc',
                'createdUsing',
                'createdUsing desc',
                'directoryScopeId',
                'directoryScopeId desc',
                'modifiedDateTime',
                'modifiedDateTime desc',
                'principalId',
                'principalId desc',
                'roleDefinitionId',
                'roleDefinitionId desc',
                'status',
                'status desc',
                'memberType',
                'memberType desc',
                'scheduleInfo',
                'scheduleInfo desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'appScopeId',
                'createdDateTime',
                'createdUsing',
                'directoryScopeId',
                'modifiedDateTime',
                'principalId',
                'roleDefinitionId',
                'status',
                'memberType',
                'scheduleInfo',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphUnifiedRoleEligibilityScheduleCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementEntitlementManagementRoleEligibilitySchedules: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleEligibilitySchedulesCount: t.procedure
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
  getRoleManagementEntitlementManagementRoleEligibilitySchedulesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            on: MicrosoftGraphRoleEligibilityScheduleFilterByCurrentUserOptionsSchema,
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
                  'appScopeId',
                  'createdDateTime',
                  'createdUsing',
                  'directoryScopeId',
                  'modifiedDateTime',
                  'principalId',
                  'roleDefinitionId',
                  'status',
                  'memberType',
                  'scheduleInfo',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                ]),
              ).check(Schema.isUnique()),
            ),
            $orderby: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'id desc',
                  'appScopeId',
                  'appScopeId desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'createdUsing',
                  'createdUsing desc',
                  'directoryScopeId',
                  'directoryScopeId desc',
                  'modifiedDateTime',
                  'modifiedDateTime desc',
                  'principalId',
                  'principalId desc',
                  'roleDefinitionId',
                  'roleDefinitionId desc',
                  'status',
                  'status desc',
                  'memberType',
                  'memberType desc',
                  'scheduleInfo',
                  'scheduleInfo desc',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          (() => {
            const M0 = BaseCollectionPaginationCountResponseSchema
            const M1 = Schema.Struct({
              value: Schema.optionalKey(
                Schema.Array(
                  Schema.Union([
                    MicrosoftGraphUnifiedRoleEligibilityScheduleSchema,
                    Schema.NullOr(Schema.Struct({})),
                  ]),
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
  getRoleManagementEntitlementManagementRoleEligibilitySchedulesUnifiedRoleEligibilityScheduleId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleEligibilitySchedule-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'appScopeId',
                  'createdDateTime',
                  'createdUsing',
                  'directoryScopeId',
                  'modifiedDateTime',
                  'principalId',
                  'roleDefinitionId',
                  'status',
                  'memberType',
                  'scheduleInfo',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementEntitlementManagementRoleEligibilitySchedulesUnifiedRoleEligibilityScheduleId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'unifiedRoleEligibilitySchedule-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementEntitlementManagementRoleEligibilitySchedulesUnifiedRoleEligibilityScheduleId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'unifiedRoleEligibilitySchedule-id': Schema.String,
            body: MicrosoftGraphUnifiedRoleEligibilityScheduleSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
