import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  BaseCollectionPaginationCountResponseSchema,
  MicrosoftGraphAccessPackageAssignmentCollectionResponseSchema,
  MicrosoftGraphAccessPackageAssignmentFilterByCurrentUserOptionsSchema,
  MicrosoftGraphAccessPackageAssignmentPolicyCollectionResponseSchema,
  MicrosoftGraphAccessPackageAssignmentPolicySchema,
  MicrosoftGraphAccessPackageAssignmentRequestCollectionResponseSchema,
  MicrosoftGraphAccessPackageAssignmentRequestFilterByCurrentUserOptionsSchema,
  MicrosoftGraphAccessPackageAssignmentRequestRequirementsSchema,
  MicrosoftGraphAccessPackageAssignmentRequestSchema,
  MicrosoftGraphAccessPackageAssignmentSchema,
  MicrosoftGraphAccessPackageCatalogCollectionResponseSchema,
  MicrosoftGraphAccessPackageCatalogSchema,
  MicrosoftGraphAccessPackageCollectionResponseSchema,
  MicrosoftGraphAccessPackageFilterByCurrentUserOptionsSchema,
  MicrosoftGraphAccessPackageQuestionCollectionResponseSchema,
  MicrosoftGraphAccessPackageQuestionSchema,
  MicrosoftGraphAccessPackageSchema,
  MicrosoftGraphAccessPackageSubjectSchema,
  MicrosoftGraphAccessReviewHistoryDefinitionCollectionResponseSchema,
  MicrosoftGraphAccessReviewHistoryDefinitionSchema,
  MicrosoftGraphAccessReviewHistoryInstanceCollectionResponseSchema,
  MicrosoftGraphAccessReviewHistoryInstanceSchema,
  MicrosoftGraphAccessReviewInstanceCollectionResponseSchema,
  MicrosoftGraphAccessReviewInstanceDecisionItemCollectionResponseSchema,
  MicrosoftGraphAccessReviewInstanceDecisionItemFilterByCurrentUserOptionsSchema,
  MicrosoftGraphAccessReviewInstanceDecisionItemSchema,
  MicrosoftGraphAccessReviewInstanceFilterByCurrentUserOptionsSchema,
  MicrosoftGraphAccessReviewInstanceSchema,
  MicrosoftGraphAccessReviewReviewerCollectionResponseSchema,
  MicrosoftGraphAccessReviewReviewerSchema,
  MicrosoftGraphAccessReviewScheduleDefinitionCollectionResponseSchema,
  MicrosoftGraphAccessReviewScheduleDefinitionFilterByCurrentUserOptionsSchema,
  MicrosoftGraphAccessReviewScheduleDefinitionSchema,
  MicrosoftGraphAccessReviewSetSchema,
  MicrosoftGraphAccessReviewStageCollectionResponseSchema,
  MicrosoftGraphAccessReviewStageFilterByCurrentUserOptionsSchema,
  MicrosoftGraphAccessReviewStageSchema,
  MicrosoftGraphAgreementAcceptanceCollectionResponseSchema,
  MicrosoftGraphAgreementAcceptanceSchema,
  MicrosoftGraphAgreementCollectionResponseSchema,
  MicrosoftGraphAgreementFileLocalizationCollectionResponseSchema,
  MicrosoftGraphAgreementFileLocalizationSchema,
  MicrosoftGraphAgreementFileSchema,
  MicrosoftGraphAgreementFileVersionCollectionResponseSchema,
  MicrosoftGraphAgreementFileVersionSchema,
  MicrosoftGraphAgreementSchema,
  MicrosoftGraphAppConsentApprovalRouteSchema,
  MicrosoftGraphAppConsentRequestCollectionResponseSchema,
  MicrosoftGraphAppConsentRequestSchema,
  MicrosoftGraphApprovalCollectionResponseSchema,
  MicrosoftGraphApprovalFilterByCurrentUserOptionsSchema,
  MicrosoftGraphApprovalSchema,
  MicrosoftGraphApprovalStageCollectionResponseSchema,
  MicrosoftGraphApprovalStageSchema,
  MicrosoftGraphConnectedOrganizationCollectionResponseSchema,
  MicrosoftGraphConnectedOrganizationSchema,
  MicrosoftGraphConsentRequestFilterByCurrentUserOptionsSchema,
  MicrosoftGraphDirectoryObjectCollectionResponseSchema,
  MicrosoftGraphDirectoryObjectSchema,
  MicrosoftGraphEntitlementManagementSchema,
  MicrosoftGraphEntitlementManagementSettingsSchema,
  MicrosoftGraphExtensionPropertySchema,
  MicrosoftGraphGroupCollectionResponseSchema,
  MicrosoftGraphIdentityGovernanceSchema,
  MicrosoftGraphTermsOfUseContainerSchema,
  MicrosoftGraphUserConsentRequestCollectionResponseSchema,
  MicrosoftGraphUserConsentRequestSchema,
  StringCollectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const identityGovernanceRouter = t.router({
  getIdentityGovernance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'accessReviews',
                'appConsent',
                'termsOfUse',
                'entitlementManagement',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'accessReviews',
                'appConsent',
                'termsOfUse',
                'entitlementManagement',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphIdentityGovernanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernance: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphIdentityGovernanceSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphIdentityGovernanceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAccessReviews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'definitions', 'historyDefinitions'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'definitions', 'historyDefinitions'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessReviewSetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceAccessReviews: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIdentityGovernanceAccessReviews: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphAccessReviewSetSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessReviewSetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAccessReviewsDefinitions: t.procedure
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
                'additionalNotificationRecipients',
                'additionalNotificationRecipients desc',
                'createdBy',
                'createdBy desc',
                'createdDateTime',
                'createdDateTime desc',
                'descriptionForAdmins',
                'descriptionForAdmins desc',
                'descriptionForReviewers',
                'descriptionForReviewers desc',
                'displayName',
                'displayName desc',
                'fallbackReviewers',
                'fallbackReviewers desc',
                'instanceEnumerationScope',
                'instanceEnumerationScope desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'reviewers',
                'reviewers desc',
                'scope',
                'scope desc',
                'settings',
                'settings desc',
                'stageSettings',
                'stageSettings desc',
                'status',
                'status desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'additionalNotificationRecipients',
                'createdBy',
                'createdDateTime',
                'descriptionForAdmins',
                'descriptionForReviewers',
                'displayName',
                'fallbackReviewers',
                'instanceEnumerationScope',
                'lastModifiedDateTime',
                'reviewers',
                'scope',
                'settings',
                'stageSettings',
                'status',
                'instances',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'instances'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphAccessReviewScheduleDefinitionCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceAccessReviewsDefinitions: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphAccessReviewScheduleDefinitionSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessReviewScheduleDefinitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAccessReviewsDefinitionsCount: t.procedure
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
  getIdentityGovernanceAccessReviewsDefinitionsMicrosoftGraphFilterByCurrentUserOnOn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          on: MicrosoftGraphAccessReviewScheduleDefinitionFilterByCurrentUserOptionsSchema,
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
                'additionalNotificationRecipients',
                'createdBy',
                'createdDateTime',
                'descriptionForAdmins',
                'descriptionForReviewers',
                'displayName',
                'fallbackReviewers',
                'instanceEnumerationScope',
                'lastModifiedDateTime',
                'reviewers',
                'scope',
                'settings',
                'stageSettings',
                'status',
                'instances',
              ]),
            ).check(Schema.isUnique()),
          ),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'additionalNotificationRecipients',
                'additionalNotificationRecipients desc',
                'createdBy',
                'createdBy desc',
                'createdDateTime',
                'createdDateTime desc',
                'descriptionForAdmins',
                'descriptionForAdmins desc',
                'descriptionForReviewers',
                'descriptionForReviewers desc',
                'displayName',
                'displayName desc',
                'fallbackReviewers',
                'fallbackReviewers desc',
                'instanceEnumerationScope',
                'instanceEnumerationScope desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'reviewers',
                'reviewers desc',
                'scope',
                'scope desc',
                'settings',
                'settings desc',
                'stageSettings',
                'stageSettings desc',
                'status',
                'status desc',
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
                  MicrosoftGraphAccessReviewScheduleDefinitionSchema,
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
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accessReviewScheduleDefinition-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'additionalNotificationRecipients',
                'createdBy',
                'createdDateTime',
                'descriptionForAdmins',
                'descriptionForReviewers',
                'displayName',
                'fallbackReviewers',
                'instanceEnumerationScope',
                'lastModifiedDateTime',
                'reviewers',
                'scope',
                'settings',
                'stageSettings',
                'status',
                'instances',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'instances'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessReviewScheduleDefinitionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'accessReviewScheduleDefinition-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accessReviewScheduleDefinition-id': Schema.String,
          body: MicrosoftGraphAccessReviewScheduleDefinitionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessReviewScheduleDefinitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstances:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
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
                  'endDateTime',
                  'endDateTime desc',
                  'fallbackReviewers',
                  'fallbackReviewers desc',
                  'reviewers',
                  'reviewers desc',
                  'scope',
                  'scope desc',
                  'startDateTime',
                  'startDateTime desc',
                  'status',
                  'status desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'endDateTime',
                  'fallbackReviewers',
                  'reviewers',
                  'scope',
                  'startDateTime',
                  'status',
                  'contactedReviewers',
                  'decisions',
                  'stages',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['*', 'contactedReviewers', 'decisions', 'stages']),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessReviewInstanceCollectionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstances:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            body: MicrosoftGraphAccessReviewInstanceSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessReviewInstanceSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            on: MicrosoftGraphAccessReviewInstanceFilterByCurrentUserOptionsSchema,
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
                  'endDateTime',
                  'fallbackReviewers',
                  'reviewers',
                  'scope',
                  'startDateTime',
                  'status',
                  'contactedReviewers',
                  'decisions',
                  'stages',
                ]),
              ).check(Schema.isUnique()),
            ),
            $orderby: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'id desc',
                  'endDateTime',
                  'endDateTime desc',
                  'fallbackReviewers',
                  'fallbackReviewers desc',
                  'reviewers',
                  'reviewers desc',
                  'scope',
                  'scope desc',
                  'startDateTime',
                  'startDateTime desc',
                  'status',
                  'status desc',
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
                    MicrosoftGraphAccessReviewInstanceSchema,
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
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            'accessReviewInstance-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'endDateTime',
                  'fallbackReviewers',
                  'reviewers',
                  'scope',
                  'startDateTime',
                  'status',
                  'contactedReviewers',
                  'decisions',
                  'stages',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['*', 'contactedReviewers', 'decisions', 'stages']),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessReviewInstanceSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            'accessReviewInstance-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            'accessReviewInstance-id': Schema.String,
            body: MicrosoftGraphAccessReviewInstanceSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessReviewInstanceSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdContactedReviewers:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            'accessReviewInstance-id': Schema.String,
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
                  'createdDateTime',
                  'createdDateTime desc',
                  'displayName',
                  'displayName desc',
                  'userPrincipalName',
                  'userPrincipalName desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['id', 'createdDateTime', 'displayName', 'userPrincipalName']),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessReviewReviewerCollectionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdContactedReviewers:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            'accessReviewInstance-id': Schema.String,
            body: MicrosoftGraphAccessReviewReviewerSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessReviewReviewerSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdContactedReviewersCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            'accessReviewInstance-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdContactedReviewersAccessReviewReviewerId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            'accessReviewInstance-id': Schema.String,
            'accessReviewReviewer-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['id', 'createdDateTime', 'displayName', 'userPrincipalName']),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessReviewReviewerSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdContactedReviewersAccessReviewReviewerId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            'accessReviewInstance-id': Schema.String,
            'accessReviewReviewer-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdContactedReviewersAccessReviewReviewerId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            'accessReviewInstance-id': Schema.String,
            'accessReviewReviewer-id': Schema.String,
            body: MicrosoftGraphAccessReviewReviewerSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessReviewReviewerSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdDecisions:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            'accessReviewInstance-id': Schema.String,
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
                  'accessReviewId',
                  'accessReviewId desc',
                  'appliedBy',
                  'appliedBy desc',
                  'appliedDateTime',
                  'appliedDateTime desc',
                  'applyResult',
                  'applyResult desc',
                  'decision',
                  'decision desc',
                  'justification',
                  'justification desc',
                  'principal',
                  'principal desc',
                  'principalLink',
                  'principalLink desc',
                  'recommendation',
                  'recommendation desc',
                  'resource',
                  'resource desc',
                  'resourceLink',
                  'resourceLink desc',
                  'reviewedBy',
                  'reviewedBy desc',
                  'reviewedDateTime',
                  'reviewedDateTime desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'accessReviewId',
                  'appliedBy',
                  'appliedDateTime',
                  'applyResult',
                  'decision',
                  'justification',
                  'principal',
                  'principalLink',
                  'recommendation',
                  'resource',
                  'resourceLink',
                  'reviewedBy',
                  'reviewedDateTime',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          MicrosoftGraphAccessReviewInstanceDecisionItemCollectionResponseSchema,
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdDecisions:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            'accessReviewInstance-id': Schema.String,
            body: MicrosoftGraphAccessReviewInstanceDecisionItemSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessReviewInstanceDecisionItemSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdDecisionsCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            'accessReviewInstance-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdDecisionsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            'accessReviewInstance-id': Schema.String,
            on: MicrosoftGraphAccessReviewInstanceDecisionItemFilterByCurrentUserOptionsSchema,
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
                  'accessReviewId',
                  'appliedBy',
                  'appliedDateTime',
                  'applyResult',
                  'decision',
                  'justification',
                  'principal',
                  'principalLink',
                  'recommendation',
                  'resource',
                  'resourceLink',
                  'reviewedBy',
                  'reviewedDateTime',
                ]),
              ).check(Schema.isUnique()),
            ),
            $orderby: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'id desc',
                  'accessReviewId',
                  'accessReviewId desc',
                  'appliedBy',
                  'appliedBy desc',
                  'appliedDateTime',
                  'appliedDateTime desc',
                  'applyResult',
                  'applyResult desc',
                  'decision',
                  'decision desc',
                  'justification',
                  'justification desc',
                  'principal',
                  'principal desc',
                  'principalLink',
                  'principalLink desc',
                  'recommendation',
                  'recommendation desc',
                  'resource',
                  'resource desc',
                  'resourceLink',
                  'resourceLink desc',
                  'reviewedBy',
                  'reviewedBy desc',
                  'reviewedDateTime',
                  'reviewedDateTime desc',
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
                    MicrosoftGraphAccessReviewInstanceDecisionItemSchema,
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
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdDecisionsAccessReviewInstanceDecisionItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            'accessReviewInstance-id': Schema.String,
            'accessReviewInstanceDecisionItem-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'accessReviewId',
                  'appliedBy',
                  'appliedDateTime',
                  'applyResult',
                  'decision',
                  'justification',
                  'principal',
                  'principalLink',
                  'recommendation',
                  'resource',
                  'resourceLink',
                  'reviewedBy',
                  'reviewedDateTime',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessReviewInstanceDecisionItemSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdDecisionsAccessReviewInstanceDecisionItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            'accessReviewInstance-id': Schema.String,
            'accessReviewInstanceDecisionItem-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdDecisionsAccessReviewInstanceDecisionItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            'accessReviewInstance-id': Schema.String,
            'accessReviewInstanceDecisionItem-id': Schema.String,
            body: MicrosoftGraphAccessReviewInstanceDecisionItemSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessReviewInstanceDecisionItemSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdMicrosoftGraphAcceptRecommendations:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            'accessReviewInstance-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdMicrosoftGraphApplyDecisions:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            'accessReviewInstance-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdMicrosoftGraphBatchRecordDecisions:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            'accessReviewInstance-id': Schema.String,
            decision: Schema.optionalKey(Schema.NullOr(Schema.String)),
            justification: Schema.optionalKey(Schema.NullOr(Schema.String)),
            principalId: Schema.optionalKey(Schema.NullOr(Schema.String)),
            resourceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdMicrosoftGraphResetDecisions:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            'accessReviewInstance-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdMicrosoftGraphSendReminder:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            'accessReviewInstance-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdMicrosoftGraphStop:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            'accessReviewInstance-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStages:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            'accessReviewInstance-id': Schema.String,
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
                  'endDateTime',
                  'endDateTime desc',
                  'fallbackReviewers',
                  'fallbackReviewers desc',
                  'reviewers',
                  'reviewers desc',
                  'startDateTime',
                  'startDateTime desc',
                  'status',
                  'status desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'endDateTime',
                  'fallbackReviewers',
                  'reviewers',
                  'startDateTime',
                  'status',
                  'decisions',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'decisions'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessReviewStageCollectionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStages:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            'accessReviewInstance-id': Schema.String,
            body: MicrosoftGraphAccessReviewStageSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessReviewStageSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            'accessReviewInstance-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            'accessReviewInstance-id': Schema.String,
            on: MicrosoftGraphAccessReviewStageFilterByCurrentUserOptionsSchema,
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
                  'endDateTime',
                  'fallbackReviewers',
                  'reviewers',
                  'startDateTime',
                  'status',
                  'decisions',
                ]),
              ).check(Schema.isUnique()),
            ),
            $orderby: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'id desc',
                  'endDateTime',
                  'endDateTime desc',
                  'fallbackReviewers',
                  'fallbackReviewers desc',
                  'reviewers',
                  'reviewers desc',
                  'startDateTime',
                  'startDateTime desc',
                  'status',
                  'status desc',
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
                    MicrosoftGraphAccessReviewStageSchema,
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
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            'accessReviewInstance-id': Schema.String,
            'accessReviewStage-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'endDateTime',
                  'fallbackReviewers',
                  'reviewers',
                  'startDateTime',
                  'status',
                  'decisions',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'decisions'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessReviewStageSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            'accessReviewInstance-id': Schema.String,
            'accessReviewStage-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            'accessReviewInstance-id': Schema.String,
            'accessReviewStage-id': Schema.String,
            body: MicrosoftGraphAccessReviewStageSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessReviewStageSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageIdDecisions:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            'accessReviewInstance-id': Schema.String,
            'accessReviewStage-id': Schema.String,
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
                  'accessReviewId',
                  'accessReviewId desc',
                  'appliedBy',
                  'appliedBy desc',
                  'appliedDateTime',
                  'appliedDateTime desc',
                  'applyResult',
                  'applyResult desc',
                  'decision',
                  'decision desc',
                  'justification',
                  'justification desc',
                  'principal',
                  'principal desc',
                  'principalLink',
                  'principalLink desc',
                  'recommendation',
                  'recommendation desc',
                  'resource',
                  'resource desc',
                  'resourceLink',
                  'resourceLink desc',
                  'reviewedBy',
                  'reviewedBy desc',
                  'reviewedDateTime',
                  'reviewedDateTime desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'accessReviewId',
                  'appliedBy',
                  'appliedDateTime',
                  'applyResult',
                  'decision',
                  'justification',
                  'principal',
                  'principalLink',
                  'recommendation',
                  'resource',
                  'resourceLink',
                  'reviewedBy',
                  'reviewedDateTime',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          MicrosoftGraphAccessReviewInstanceDecisionItemCollectionResponseSchema,
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageIdDecisions:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            'accessReviewInstance-id': Schema.String,
            'accessReviewStage-id': Schema.String,
            body: MicrosoftGraphAccessReviewInstanceDecisionItemSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessReviewInstanceDecisionItemSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageIdDecisionsCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            'accessReviewInstance-id': Schema.String,
            'accessReviewStage-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageIdDecisionsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            'accessReviewInstance-id': Schema.String,
            'accessReviewStage-id': Schema.String,
            on: MicrosoftGraphAccessReviewInstanceDecisionItemFilterByCurrentUserOptionsSchema,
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
                  'accessReviewId',
                  'appliedBy',
                  'appliedDateTime',
                  'applyResult',
                  'decision',
                  'justification',
                  'principal',
                  'principalLink',
                  'recommendation',
                  'resource',
                  'resourceLink',
                  'reviewedBy',
                  'reviewedDateTime',
                ]),
              ).check(Schema.isUnique()),
            ),
            $orderby: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'id desc',
                  'accessReviewId',
                  'accessReviewId desc',
                  'appliedBy',
                  'appliedBy desc',
                  'appliedDateTime',
                  'appliedDateTime desc',
                  'applyResult',
                  'applyResult desc',
                  'decision',
                  'decision desc',
                  'justification',
                  'justification desc',
                  'principal',
                  'principal desc',
                  'principalLink',
                  'principalLink desc',
                  'recommendation',
                  'recommendation desc',
                  'resource',
                  'resource desc',
                  'resourceLink',
                  'resourceLink desc',
                  'reviewedBy',
                  'reviewedBy desc',
                  'reviewedDateTime',
                  'reviewedDateTime desc',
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
                    MicrosoftGraphAccessReviewInstanceDecisionItemSchema,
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
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageIdDecisionsAccessReviewInstanceDecisionItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            'accessReviewInstance-id': Schema.String,
            'accessReviewStage-id': Schema.String,
            'accessReviewInstanceDecisionItem-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'accessReviewId',
                  'appliedBy',
                  'appliedDateTime',
                  'applyResult',
                  'decision',
                  'justification',
                  'principal',
                  'principalLink',
                  'recommendation',
                  'resource',
                  'resourceLink',
                  'reviewedBy',
                  'reviewedDateTime',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessReviewInstanceDecisionItemSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageIdDecisionsAccessReviewInstanceDecisionItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            'accessReviewInstance-id': Schema.String,
            'accessReviewStage-id': Schema.String,
            'accessReviewInstanceDecisionItem-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageIdDecisionsAccessReviewInstanceDecisionItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            'accessReviewInstance-id': Schema.String,
            'accessReviewStage-id': Schema.String,
            'accessReviewInstanceDecisionItem-id': Schema.String,
            body: MicrosoftGraphAccessReviewInstanceDecisionItemSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessReviewInstanceDecisionItemSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageIdMicrosoftGraphStop:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewScheduleDefinition-id': Schema.String,
            'accessReviewInstance-id': Schema.String,
            'accessReviewStage-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdMicrosoftGraphStop:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'accessReviewScheduleDefinition-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsHistoryDefinitions: t.procedure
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
                'createdBy',
                'createdBy desc',
                'createdDateTime',
                'createdDateTime desc',
                'decisions',
                'decisions desc',
                'displayName',
                'displayName desc',
                'reviewHistoryPeriodEndDateTime',
                'reviewHistoryPeriodEndDateTime desc',
                'reviewHistoryPeriodStartDateTime',
                'reviewHistoryPeriodStartDateTime desc',
                'scheduleSettings',
                'scheduleSettings desc',
                'scopes',
                'scopes desc',
                'status',
                'status desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdBy',
                'createdDateTime',
                'decisions',
                'displayName',
                'reviewHistoryPeriodEndDateTime',
                'reviewHistoryPeriodStartDateTime',
                'scheduleSettings',
                'scopes',
                'status',
                'instances',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'instances'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphAccessReviewHistoryDefinitionCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceAccessReviewsHistoryDefinitions: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphAccessReviewHistoryDefinitionSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessReviewHistoryDefinitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAccessReviewsHistoryDefinitionsCount: t.procedure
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
  getIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accessReviewHistoryDefinition-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdBy',
                'createdDateTime',
                'decisions',
                'displayName',
                'reviewHistoryPeriodEndDateTime',
                'reviewHistoryPeriodStartDateTime',
                'scheduleSettings',
                'scopes',
                'status',
                'instances',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'instances'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessReviewHistoryDefinitionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'accessReviewHistoryDefinition-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accessReviewHistoryDefinition-id': Schema.String,
          body: MicrosoftGraphAccessReviewHistoryDefinitionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessReviewHistoryDefinitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionIdInstances:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewHistoryDefinition-id': Schema.String,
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
                  'downloadUri',
                  'downloadUri desc',
                  'expirationDateTime',
                  'expirationDateTime desc',
                  'fulfilledDateTime',
                  'fulfilledDateTime desc',
                  'reviewHistoryPeriodEndDateTime',
                  'reviewHistoryPeriodEndDateTime desc',
                  'reviewHistoryPeriodStartDateTime',
                  'reviewHistoryPeriodStartDateTime desc',
                  'runDateTime',
                  'runDateTime desc',
                  'status',
                  'status desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'downloadUri',
                  'expirationDateTime',
                  'fulfilledDateTime',
                  'reviewHistoryPeriodEndDateTime',
                  'reviewHistoryPeriodStartDateTime',
                  'runDateTime',
                  'status',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          MicrosoftGraphAccessReviewHistoryInstanceCollectionResponseSchema,
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionIdInstances:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewHistoryDefinition-id': Schema.String,
            body: MicrosoftGraphAccessReviewHistoryInstanceSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessReviewHistoryInstanceSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionIdInstancesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewHistoryDefinition-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionIdInstancesAccessReviewHistoryInstanceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewHistoryDefinition-id': Schema.String,
            'accessReviewHistoryInstance-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'downloadUri',
                  'expirationDateTime',
                  'fulfilledDateTime',
                  'reviewHistoryPeriodEndDateTime',
                  'reviewHistoryPeriodStartDateTime',
                  'runDateTime',
                  'status',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessReviewHistoryInstanceSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionIdInstancesAccessReviewHistoryInstanceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewHistoryDefinition-id': Schema.String,
            'accessReviewHistoryInstance-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionIdInstancesAccessReviewHistoryInstanceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewHistoryDefinition-id': Schema.String,
            'accessReviewHistoryInstance-id': Schema.String,
            body: MicrosoftGraphAccessReviewHistoryInstanceSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessReviewHistoryInstanceSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionIdInstancesAccessReviewHistoryInstanceIdMicrosoftGraphGenerateDownloadUri:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessReviewHistoryDefinition-id': Schema.String,
            'accessReviewHistoryInstance-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([
            MicrosoftGraphAccessReviewHistoryInstanceSchema,
            Schema.NullOr(Schema.Struct({})),
          ]),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAppConsent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'appConsentRequests'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'appConsentRequests'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAppConsentApprovalRouteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceAppConsent: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIdentityGovernanceAppConsent: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphAppConsentApprovalRouteSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAppConsentApprovalRouteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAppConsentAppConsentRequests: t.procedure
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
                'appDisplayName',
                'appDisplayName desc',
                'appId',
                'appId desc',
                'pendingScopes',
                'pendingScopes desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'appDisplayName',
                'appId',
                'pendingScopes',
                'userConsentRequests',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'userConsentRequests'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAppConsentRequestCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceAppConsentAppConsentRequests: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphAppConsentRequestSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAppConsentRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAppConsentAppConsentRequestsCount: t.procedure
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
  getIdentityGovernanceAppConsentAppConsentRequestsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            on: MicrosoftGraphConsentRequestFilterByCurrentUserOptionsSchema,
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
                  'appDisplayName',
                  'appId',
                  'pendingScopes',
                  'userConsentRequests',
                ]),
              ).check(Schema.isUnique()),
            ),
            $orderby: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'id desc',
                  'appDisplayName',
                  'appDisplayName desc',
                  'appId',
                  'appId desc',
                  'pendingScopes',
                  'pendingScopes desc',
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
                    MicrosoftGraphAppConsentRequestSchema,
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
  getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'appConsentRequest-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'appDisplayName',
                'appId',
                'pendingScopes',
                'userConsentRequests',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'userConsentRequests'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAppConsentRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'appConsentRequest-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'appConsentRequest-id': Schema.String,
          body: MicrosoftGraphAppConsentRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAppConsentRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequests:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'appConsentRequest-id': Schema.String,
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
                  'reason',
                  'reason desc',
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
                  'reason',
                  'approval',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'approval'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUserConsentRequestCollectionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequests:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'appConsentRequest-id': Schema.String,
            body: MicrosoftGraphUserConsentRequestSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUserConsentRequestSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'appConsentRequest-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'appConsentRequest-id': Schema.String,
            on: MicrosoftGraphConsentRequestFilterByCurrentUserOptionsSchema,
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
                  'reason',
                  'approval',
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
                  'reason',
                  'reason desc',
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
                    MicrosoftGraphUserConsentRequestSchema,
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
  getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'appConsentRequest-id': Schema.String,
            'userConsentRequest-id': Schema.String,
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
                  'reason',
                  'approval',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'approval'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUserConsentRequestSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'appConsentRequest-id': Schema.String,
            'userConsentRequest-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'appConsentRequest-id': Schema.String,
            'userConsentRequest-id': Schema.String,
            body: MicrosoftGraphUserConsentRequestSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUserConsentRequestSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApproval:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'appConsentRequest-id': Schema.String,
            'userConsentRequest-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'stages'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'stages'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphApprovalSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApproval:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'appConsentRequest-id': Schema.String,
            'userConsentRequest-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApproval:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'appConsentRequest-id': Schema.String,
            'userConsentRequest-id': Schema.String,
            body: MicrosoftGraphApprovalSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphApprovalSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApprovalStages:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'appConsentRequest-id': Schema.String,
            'userConsentRequest-id': Schema.String,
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
                  'assignedToMe',
                  'assignedToMe desc',
                  'displayName',
                  'displayName desc',
                  'justification',
                  'justification desc',
                  'reviewedBy',
                  'reviewedBy desc',
                  'reviewedDateTime',
                  'reviewedDateTime desc',
                  'reviewResult',
                  'reviewResult desc',
                  'status',
                  'status desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'assignedToMe',
                  'displayName',
                  'justification',
                  'reviewedBy',
                  'reviewedDateTime',
                  'reviewResult',
                  'status',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphApprovalStageCollectionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApprovalStages:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'appConsentRequest-id': Schema.String,
            'userConsentRequest-id': Schema.String,
            body: MicrosoftGraphApprovalStageSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphApprovalStageSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApprovalStagesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'appConsentRequest-id': Schema.String,
            'userConsentRequest-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApprovalStagesApprovalStageId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'appConsentRequest-id': Schema.String,
            'userConsentRequest-id': Schema.String,
            'approvalStage-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'assignedToMe',
                  'displayName',
                  'justification',
                  'reviewedBy',
                  'reviewedDateTime',
                  'reviewResult',
                  'status',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphApprovalStageSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApprovalStagesApprovalStageId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'appConsentRequest-id': Schema.String,
            'userConsentRequest-id': Schema.String,
            'approvalStage-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApprovalStagesApprovalStageId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'appConsentRequest-id': Schema.String,
            'userConsentRequest-id': Schema.String,
            'approvalStage-id': Schema.String,
            body: MicrosoftGraphApprovalStageSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphApprovalStageSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagement: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'accessPackageAssignmentApprovals',
                'accessPackages',
                'assignmentPolicies',
                'assignmentRequests',
                'assignments',
                'catalogs',
                'connectedOrganizations',
                'settings',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'accessPackageAssignmentApprovals',
                'accessPackages',
                'assignmentPolicies',
                'assignmentRequests',
                'assignments',
                'catalogs',
                'connectedOrganizations',
                'settings',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEntitlementManagementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceEntitlementManagement: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIdentityGovernanceEntitlementManagement: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphEntitlementManagementSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEntitlementManagementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovals: t.procedure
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
            Schema.Array(Schema.Literals(['id', 'id desc'])).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'stages'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'stages'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphApprovalCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovals: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphApprovalSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphApprovalSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsCount: t.procedure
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
  getIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            on: MicrosoftGraphApprovalFilterByCurrentUserOptionsSchema,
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
              Schema.Array(Schema.Literals(['id', 'stages'])).check(Schema.isUnique()),
            ),
            $orderby: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'id desc'])).check(Schema.isUnique()),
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
                  Schema.Union([MicrosoftGraphApprovalSchema, Schema.NullOr(Schema.Struct({}))]),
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
  getIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'approval-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'stages'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'stages'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphApprovalSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalId:
    t.procedure
      .input(Schema.toStandardSchemaV1(Schema.Struct({ 'approval-id': Schema.String })))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'approval-id': Schema.String, body: MicrosoftGraphApprovalSchema }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphApprovalSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalIdStages:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'approval-id': Schema.String,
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
                  'assignedToMe',
                  'assignedToMe desc',
                  'displayName',
                  'displayName desc',
                  'justification',
                  'justification desc',
                  'reviewedBy',
                  'reviewedBy desc',
                  'reviewedDateTime',
                  'reviewedDateTime desc',
                  'reviewResult',
                  'reviewResult desc',
                  'status',
                  'status desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'assignedToMe',
                  'displayName',
                  'justification',
                  'reviewedBy',
                  'reviewedDateTime',
                  'reviewResult',
                  'status',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphApprovalStageCollectionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalIdStages:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'approval-id': Schema.String, body: MicrosoftGraphApprovalStageSchema }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphApprovalStageSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalIdStagesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'approval-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalIdStagesApprovalStageId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'approval-id': Schema.String,
            'approvalStage-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'assignedToMe',
                  'displayName',
                  'justification',
                  'reviewedBy',
                  'reviewedDateTime',
                  'reviewResult',
                  'status',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphApprovalStageSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalIdStagesApprovalStageId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'approval-id': Schema.String, 'approvalStage-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalIdStagesApprovalStageId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'approval-id': Schema.String,
            'approvalStage-id': Schema.String,
            body: MicrosoftGraphApprovalStageSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphApprovalStageSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackages: t.procedure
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
                'createdDateTime',
                'createdDateTime desc',
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'isHidden',
                'isHidden desc',
                'modifiedDateTime',
                'modifiedDateTime desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdDateTime',
                'description',
                'displayName',
                'isHidden',
                'modifiedDateTime',
                'accessPackagesIncompatibleWith',
                'assignmentPolicies',
                'catalog',
                'incompatibleAccessPackages',
                'incompatibleGroups',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'accessPackagesIncompatibleWith',
                'assignmentPolicies',
                'catalog',
                'incompatibleAccessPackages',
                'incompatibleGroups',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceEntitlementManagementAccessPackages: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAccessPackagesCount: t.procedure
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
  getIdentityGovernanceEntitlementManagementAccessPackagesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            on: MicrosoftGraphAccessPackageFilterByCurrentUserOptionsSchema,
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
                  'createdDateTime',
                  'description',
                  'displayName',
                  'isHidden',
                  'modifiedDateTime',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ).check(Schema.isUnique()),
            ),
            $orderby: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'id desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'description',
                  'description desc',
                  'displayName',
                  'displayName desc',
                  'isHidden',
                  'isHidden desc',
                  'modifiedDateTime',
                  'modifiedDateTime desc',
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
                    MicrosoftGraphAccessPackageSchema,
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
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accessPackage-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdDateTime',
                'description',
                'displayName',
                'isHidden',
                'modifiedDateTime',
                'accessPackagesIncompatibleWith',
                'assignmentPolicies',
                'catalog',
                'incompatibleAccessPackages',
                'incompatibleGroups',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'accessPackagesIncompatibleWith',
                'assignmentPolicies',
                'catalog',
                'incompatibleAccessPackages',
                'incompatibleGroups',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'accessPackage-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accessPackage-id': Schema.String,
          body: MicrosoftGraphAccessPackageSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAccessPackagesIncompatibleWith:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackage-id': Schema.String,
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
                  'createdDateTime',
                  'createdDateTime desc',
                  'description',
                  'description desc',
                  'displayName',
                  'displayName desc',
                  'isHidden',
                  'isHidden desc',
                  'modifiedDateTime',
                  'modifiedDateTime desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'isHidden',
                  'modifiedDateTime',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  '*',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageCollectionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAccessPackagesIncompatibleWithCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackage-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAccessPackagesIncompatibleWithAccessPackageId1:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackage-id': Schema.String,
            'accessPackage-id1': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'isHidden',
                  'modifiedDateTime',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  '*',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPolicies:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackage-id': Schema.String,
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
                  'allowedTargetScope',
                  'allowedTargetScope desc',
                  'automaticRequestSettings',
                  'automaticRequestSettings desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'description',
                  'description desc',
                  'displayName',
                  'displayName desc',
                  'expiration',
                  'expiration desc',
                  'modifiedDateTime',
                  'modifiedDateTime desc',
                  'requestApprovalSettings',
                  'requestApprovalSettings desc',
                  'requestorSettings',
                  'requestorSettings desc',
                  'reviewSettings',
                  'reviewSettings desc',
                  'specificAllowedTargets',
                  'specificAllowedTargets desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'allowedTargetScope',
                  'automaticRequestSettings',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'expiration',
                  'modifiedDateTime',
                  'requestApprovalSettings',
                  'requestorSettings',
                  'reviewSettings',
                  'specificAllowedTargets',
                  'accessPackage',
                  'catalog',
                  'questions',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'accessPackage', 'catalog', 'questions'])).check(
                Schema.isUnique(),
              ),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          MicrosoftGraphAccessPackageAssignmentPolicyCollectionResponseSchema,
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPolicies:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackage-id': Schema.String,
            body: MicrosoftGraphAccessPackageAssignmentPolicySchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageAssignmentPolicySchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackage-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackage-id': Schema.String,
            'accessPackageAssignmentPolicy-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'allowedTargetScope',
                  'automaticRequestSettings',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'expiration',
                  'modifiedDateTime',
                  'requestApprovalSettings',
                  'requestorSettings',
                  'reviewSettings',
                  'specificAllowedTargets',
                  'accessPackage',
                  'catalog',
                  'questions',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'accessPackage', 'catalog', 'questions'])).check(
                Schema.isUnique(),
              ),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageAssignmentPolicySchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackage-id': Schema.String,
            'accessPackageAssignmentPolicy-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackage-id': Schema.String,
            'accessPackageAssignmentPolicy-id': Schema.String,
            body: MicrosoftGraphAccessPackageAssignmentPolicySchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageAssignmentPolicySchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdAccessPackage:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackage-id': Schema.String,
            'accessPackageAssignmentPolicy-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'isHidden',
                  'modifiedDateTime',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  '*',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdCatalog:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackage-id': Schema.String,
            'accessPackageAssignmentPolicy-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'catalogType',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'isExternallyVisible',
                  'modifiedDateTime',
                  'state',
                  'accessPackages',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'accessPackages'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageCatalogSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestions:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackage-id': Schema.String,
            'accessPackageAssignmentPolicy-id': Schema.String,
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
                  'isAnswerEditable',
                  'isAnswerEditable desc',
                  'isRequired',
                  'isRequired desc',
                  'localizations',
                  'localizations desc',
                  'sequence',
                  'sequence desc',
                  'text',
                  'text desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'isAnswerEditable',
                  'isRequired',
                  'localizations',
                  'sequence',
                  'text',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageQuestionCollectionResponseSchema),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestions:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackage-id': Schema.String,
            'accessPackageAssignmentPolicy-id': Schema.String,
            body: MicrosoftGraphAccessPackageQuestionSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageQuestionSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackage-id': Schema.String,
            'accessPackageAssignmentPolicy-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackage-id': Schema.String,
            'accessPackageAssignmentPolicy-id': Schema.String,
            'accessPackageQuestion-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'isAnswerEditable',
                  'isRequired',
                  'localizations',
                  'sequence',
                  'text',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageQuestionSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackage-id': Schema.String,
            'accessPackageAssignmentPolicy-id': Schema.String,
            'accessPackageQuestion-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackage-id': Schema.String,
            'accessPackageAssignmentPolicy-id': Schema.String,
            'accessPackageQuestion-id': Schema.String,
            body: MicrosoftGraphAccessPackageQuestionSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageQuestionSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdCatalog: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accessPackage-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'catalogType',
                'createdDateTime',
                'description',
                'displayName',
                'isExternallyVisible',
                'modifiedDateTime',
                'state',
                'accessPackages',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'accessPackages'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageCatalogSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleAccessPackages:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackage-id': Schema.String,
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
                  'createdDateTime',
                  'createdDateTime desc',
                  'description',
                  'description desc',
                  'displayName',
                  'displayName desc',
                  'isHidden',
                  'isHidden desc',
                  'modifiedDateTime',
                  'modifiedDateTime desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'isHidden',
                  'modifiedDateTime',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  '*',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageCollectionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleAccessPackagesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackage-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleAccessPackagesRef:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackage-id': Schema.String,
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
                  'createdDateTime',
                  'createdDateTime desc',
                  'description',
                  'description desc',
                  'displayName',
                  'displayName desc',
                  'isHidden',
                  'isHidden desc',
                  'modifiedDateTime',
                  'modifiedDateTime desc',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(StringCollectionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleAccessPackagesRef:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackage-id': Schema.String,
            '@odata.id': Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleAccessPackagesAccessPackageId1Ref:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackage-id': Schema.String,
            'accessPackage-id1': Schema.String,
            '@id': Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleGroups:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackage-id': Schema.String,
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
                  'assignedLabels',
                  'assignedLabels desc',
                  'assignedLicenses',
                  'assignedLicenses desc',
                  'classification',
                  'classification desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'description',
                  'description desc',
                  'displayName',
                  'displayName desc',
                  'expirationDateTime',
                  'expirationDateTime desc',
                  'groupTypes',
                  'groupTypes desc',
                  'hasMembersWithLicenseErrors',
                  'hasMembersWithLicenseErrors desc',
                  'isAssignableToRole',
                  'isAssignableToRole desc',
                  'licenseProcessingState',
                  'licenseProcessingState desc',
                  'mail',
                  'mail desc',
                  'mailEnabled',
                  'mailEnabled desc',
                  'mailNickname',
                  'mailNickname desc',
                  'membershipRule',
                  'membershipRule desc',
                  'membershipRuleProcessingState',
                  'membershipRuleProcessingState desc',
                  'onPremisesDomainName',
                  'onPremisesDomainName desc',
                  'onPremisesLastSyncDateTime',
                  'onPremisesLastSyncDateTime desc',
                  'onPremisesNetBiosName',
                  'onPremisesNetBiosName desc',
                  'onPremisesProvisioningErrors',
                  'onPremisesProvisioningErrors desc',
                  'onPremisesSamAccountName',
                  'onPremisesSamAccountName desc',
                  'onPremisesSecurityIdentifier',
                  'onPremisesSecurityIdentifier desc',
                  'onPremisesSyncEnabled',
                  'onPremisesSyncEnabled desc',
                  'preferredDataLocation',
                  'preferredDataLocation desc',
                  'preferredLanguage',
                  'preferredLanguage desc',
                  'proxyAddresses',
                  'proxyAddresses desc',
                  'renewedDateTime',
                  'renewedDateTime desc',
                  'securityEnabled',
                  'securityEnabled desc',
                  'securityIdentifier',
                  'securityIdentifier desc',
                  'theme',
                  'theme desc',
                  'visibility',
                  'visibility desc',
                  'allowExternalSenders',
                  'allowExternalSenders desc',
                  'autoSubscribeNewMembers',
                  'autoSubscribeNewMembers desc',
                  'hideFromAddressLists',
                  'hideFromAddressLists desc',
                  'hideFromOutlookClients',
                  'hideFromOutlookClients desc',
                  'isSubscribedByMail',
                  'isSubscribedByMail desc',
                  'unseenCount',
                  'unseenCount desc',
                  'isArchived',
                  'isArchived desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'deletedDateTime',
                  'assignedLabels',
                  'assignedLicenses',
                  'classification',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'expirationDateTime',
                  'groupTypes',
                  'hasMembersWithLicenseErrors',
                  'isAssignableToRole',
                  'licenseProcessingState',
                  'mail',
                  'mailEnabled',
                  'mailNickname',
                  'membershipRule',
                  'membershipRuleProcessingState',
                  'onPremisesDomainName',
                  'onPremisesLastSyncDateTime',
                  'onPremisesNetBiosName',
                  'onPremisesProvisioningErrors',
                  'onPremisesSamAccountName',
                  'onPremisesSecurityIdentifier',
                  'onPremisesSyncEnabled',
                  'preferredDataLocation',
                  'preferredLanguage',
                  'proxyAddresses',
                  'renewedDateTime',
                  'securityEnabled',
                  'securityIdentifier',
                  'theme',
                  'visibility',
                  'allowExternalSenders',
                  'autoSubscribeNewMembers',
                  'hideFromAddressLists',
                  'hideFromOutlookClients',
                  'isSubscribedByMail',
                  'unseenCount',
                  'isArchived',
                  'appRoleAssignments',
                  'createdOnBehalfOf',
                  'memberOf',
                  'members',
                  'membersWithLicenseErrors',
                  'owners',
                  'permissionGrants',
                  'settings',
                  'transitiveMemberOf',
                  'transitiveMembers',
                  'acceptedSenders',
                  'calendar',
                  'calendarView',
                  'conversations',
                  'events',
                  'rejectedSenders',
                  'threads',
                  'drive',
                  'drives',
                  'sites',
                  'extensions',
                  'groupLifecyclePolicies',
                  'planner',
                  'onenote',
                  'photo',
                  'photos',
                  'team',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  '*',
                  'appRoleAssignments',
                  'createdOnBehalfOf',
                  'memberOf',
                  'members',
                  'membersWithLicenseErrors',
                  'owners',
                  'permissionGrants',
                  'settings',
                  'transitiveMemberOf',
                  'transitiveMembers',
                  'acceptedSenders',
                  'calendar',
                  'calendarView',
                  'conversations',
                  'events',
                  'rejectedSenders',
                  'threads',
                  'drive',
                  'drives',
                  'sites',
                  'extensions',
                  'groupLifecyclePolicies',
                  'planner',
                  'onenote',
                  'photo',
                  'photos',
                  'team',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphGroupCollectionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleGroupsCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackage-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleGroupsRef:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackage-id': Schema.String,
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
                  'assignedLabels',
                  'assignedLabels desc',
                  'assignedLicenses',
                  'assignedLicenses desc',
                  'classification',
                  'classification desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'description',
                  'description desc',
                  'displayName',
                  'displayName desc',
                  'expirationDateTime',
                  'expirationDateTime desc',
                  'groupTypes',
                  'groupTypes desc',
                  'hasMembersWithLicenseErrors',
                  'hasMembersWithLicenseErrors desc',
                  'isAssignableToRole',
                  'isAssignableToRole desc',
                  'licenseProcessingState',
                  'licenseProcessingState desc',
                  'mail',
                  'mail desc',
                  'mailEnabled',
                  'mailEnabled desc',
                  'mailNickname',
                  'mailNickname desc',
                  'membershipRule',
                  'membershipRule desc',
                  'membershipRuleProcessingState',
                  'membershipRuleProcessingState desc',
                  'onPremisesDomainName',
                  'onPremisesDomainName desc',
                  'onPremisesLastSyncDateTime',
                  'onPremisesLastSyncDateTime desc',
                  'onPremisesNetBiosName',
                  'onPremisesNetBiosName desc',
                  'onPremisesProvisioningErrors',
                  'onPremisesProvisioningErrors desc',
                  'onPremisesSamAccountName',
                  'onPremisesSamAccountName desc',
                  'onPremisesSecurityIdentifier',
                  'onPremisesSecurityIdentifier desc',
                  'onPremisesSyncEnabled',
                  'onPremisesSyncEnabled desc',
                  'preferredDataLocation',
                  'preferredDataLocation desc',
                  'preferredLanguage',
                  'preferredLanguage desc',
                  'proxyAddresses',
                  'proxyAddresses desc',
                  'renewedDateTime',
                  'renewedDateTime desc',
                  'securityEnabled',
                  'securityEnabled desc',
                  'securityIdentifier',
                  'securityIdentifier desc',
                  'theme',
                  'theme desc',
                  'visibility',
                  'visibility desc',
                  'allowExternalSenders',
                  'allowExternalSenders desc',
                  'autoSubscribeNewMembers',
                  'autoSubscribeNewMembers desc',
                  'hideFromAddressLists',
                  'hideFromAddressLists desc',
                  'hideFromOutlookClients',
                  'hideFromOutlookClients desc',
                  'isSubscribedByMail',
                  'isSubscribedByMail desc',
                  'unseenCount',
                  'unseenCount desc',
                  'isArchived',
                  'isArchived desc',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(StringCollectionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleGroupsRef:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackage-id': Schema.String,
            '@odata.id': Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleGroupsGroupIdRef:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackage-id': Schema.String,
            'group-id': Schema.String,
            '@id': Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdMicrosoftGraphGetApplicablePolicyRequirements:
    t.procedure
      .input(Schema.toStandardSchemaV1(Schema.Struct({ 'accessPackage-id': Schema.String })))
      .output(
        Schema.toStandardSchemaV1(
          (() => {
            const M0 = BaseCollectionPaginationCountResponseSchema
            const M1 = Schema.Struct({
              value: Schema.optionalKey(
                Schema.Array(
                  Schema.Union([
                    MicrosoftGraphAccessPackageAssignmentRequestRequirementsSchema,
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentPolicies: t.procedure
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
                'allowedTargetScope',
                'allowedTargetScope desc',
                'automaticRequestSettings',
                'automaticRequestSettings desc',
                'createdDateTime',
                'createdDateTime desc',
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'expiration',
                'expiration desc',
                'modifiedDateTime',
                'modifiedDateTime desc',
                'requestApprovalSettings',
                'requestApprovalSettings desc',
                'requestorSettings',
                'requestorSettings desc',
                'reviewSettings',
                'reviewSettings desc',
                'specificAllowedTargets',
                'specificAllowedTargets desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'allowedTargetScope',
                'automaticRequestSettings',
                'createdDateTime',
                'description',
                'displayName',
                'expiration',
                'modifiedDateTime',
                'requestApprovalSettings',
                'requestorSettings',
                'reviewSettings',
                'specificAllowedTargets',
                'accessPackage',
                'catalog',
                'questions',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'accessPackage', 'catalog', 'questions'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphAccessPackageAssignmentPolicyCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceEntitlementManagementAssignmentPolicies: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageAssignmentPolicySchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageAssignmentPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAssignmentPoliciesCount: t.procedure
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
  getIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageAssignmentPolicy-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'allowedTargetScope',
                  'automaticRequestSettings',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'expiration',
                  'modifiedDateTime',
                  'requestApprovalSettings',
                  'requestorSettings',
                  'reviewSettings',
                  'specificAllowedTargets',
                  'accessPackage',
                  'catalog',
                  'questions',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'accessPackage', 'catalog', 'questions'])).check(
                Schema.isUnique(),
              ),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageAssignmentPolicySchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageAssignmentPolicy-id': Schema.String,
            body: MicrosoftGraphAccessPackageAssignmentPolicySchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageAssignmentPolicySchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'accessPackageAssignmentPolicy-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyIdAccessPackage:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageAssignmentPolicy-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'isHidden',
                  'modifiedDateTime',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  '*',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyIdCatalog:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageAssignmentPolicy-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'catalogType',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'isExternallyVisible',
                  'modifiedDateTime',
                  'state',
                  'accessPackages',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'accessPackages'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageCatalogSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestions:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageAssignmentPolicy-id': Schema.String,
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
                  'isAnswerEditable',
                  'isAnswerEditable desc',
                  'isRequired',
                  'isRequired desc',
                  'localizations',
                  'localizations desc',
                  'sequence',
                  'sequence desc',
                  'text',
                  'text desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'isAnswerEditable',
                  'isRequired',
                  'localizations',
                  'sequence',
                  'text',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageQuestionCollectionResponseSchema),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestions:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageAssignmentPolicy-id': Schema.String,
            body: MicrosoftGraphAccessPackageQuestionSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageQuestionSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageAssignmentPolicy-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageAssignmentPolicy-id': Schema.String,
            'accessPackageQuestion-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'isAnswerEditable',
                  'isRequired',
                  'localizations',
                  'sequence',
                  'text',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageQuestionSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageAssignmentPolicy-id': Schema.String,
            'accessPackageQuestion-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageAssignmentPolicy-id': Schema.String,
            'accessPackageQuestion-id': Schema.String,
            body: MicrosoftGraphAccessPackageQuestionSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageQuestionSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentRequests: t.procedure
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
                'answers',
                'answers desc',
                'completedDateTime',
                'completedDateTime desc',
                'createdDateTime',
                'createdDateTime desc',
                'requestType',
                'requestType desc',
                'schedule',
                'schedule desc',
                'state',
                'state desc',
                'status',
                'status desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'answers',
                'completedDateTime',
                'createdDateTime',
                'requestType',
                'schedule',
                'state',
                'status',
                'accessPackage',
                'assignment',
                'requestor',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'accessPackage', 'assignment', 'requestor'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphAccessPackageAssignmentRequestCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceEntitlementManagementAssignmentRequests: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageAssignmentRequestSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageAssignmentRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAssignmentRequestsCount: t.procedure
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
  getIdentityGovernanceEntitlementManagementAssignmentRequestsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            on: MicrosoftGraphAccessPackageAssignmentRequestFilterByCurrentUserOptionsSchema,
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
                  'answers',
                  'completedDateTime',
                  'createdDateTime',
                  'requestType',
                  'schedule',
                  'state',
                  'status',
                  'accessPackage',
                  'assignment',
                  'requestor',
                ]),
              ).check(Schema.isUnique()),
            ),
            $orderby: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'id desc',
                  'answers',
                  'answers desc',
                  'completedDateTime',
                  'completedDateTime desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'requestType',
                  'requestType desc',
                  'schedule',
                  'schedule desc',
                  'state',
                  'state desc',
                  'status',
                  'status desc',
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
                    MicrosoftGraphAccessPackageAssignmentRequestSchema,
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
  getIdentityGovernanceEntitlementManagementAssignmentRequestsAccessPackageAssignmentRequestId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageAssignmentRequest-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'answers',
                  'completedDateTime',
                  'createdDateTime',
                  'requestType',
                  'schedule',
                  'state',
                  'status',
                  'accessPackage',
                  'assignment',
                  'requestor',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['*', 'accessPackage', 'assignment', 'requestor']),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageAssignmentRequestSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementAssignmentRequestsAccessPackageAssignmentRequestId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'accessPackageAssignmentRequest-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceEntitlementManagementAssignmentRequestsAccessPackageAssignmentRequestId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageAssignmentRequest-id': Schema.String,
            body: MicrosoftGraphAccessPackageAssignmentRequestSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageAssignmentRequestSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentRequestsAccessPackageAssignmentRequestIdAccessPackage:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageAssignmentRequest-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'isHidden',
                  'modifiedDateTime',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  '*',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentRequestsAccessPackageAssignmentRequestIdAssignment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageAssignmentRequest-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'expiredDateTime',
                  'schedule',
                  'state',
                  'status',
                  'accessPackage',
                  'assignmentPolicy',
                  'target',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['*', 'accessPackage', 'assignmentPolicy', 'target']),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageAssignmentSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementAssignmentRequestsAccessPackageAssignmentRequestIdMicrosoftGraphCancel:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'accessPackageAssignmentRequest-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementAssignmentRequestsAccessPackageAssignmentRequestIdMicrosoftGraphReprocess:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'accessPackageAssignmentRequest-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentRequestsAccessPackageAssignmentRequestIdRequestor:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageAssignmentRequest-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'displayName',
                  'email',
                  'objectId',
                  'onPremisesSecurityIdentifier',
                  'principalName',
                  'subjectType',
                  'connectedOrganization',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'connectedOrganization'])).check(
                Schema.isUnique(),
              ),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageSubjectSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignments: t.procedure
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
                'expiredDateTime',
                'expiredDateTime desc',
                'schedule',
                'schedule desc',
                'state',
                'state desc',
                'status',
                'status desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'expiredDateTime',
                'schedule',
                'state',
                'status',
                'accessPackage',
                'assignmentPolicy',
                'target',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'accessPackage', 'assignmentPolicy', 'target']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageAssignmentCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceEntitlementManagementAssignments: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageAssignmentSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAssignmentsCount: t.procedure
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
  getIdentityGovernanceEntitlementManagementAssignmentsMicrosoftGraphAdditionalAccess: t.procedure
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
                'expiredDateTime',
                'schedule',
                'state',
                'status',
                'accessPackage',
                'assignmentPolicy',
                'target',
              ]),
            ).check(Schema.isUnique()),
          ),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'expiredDateTime',
                'expiredDateTime desc',
                'schedule',
                'schedule desc',
                'state',
                'state desc',
                'status',
                'status desc',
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
                  MicrosoftGraphAccessPackageAssignmentSchema,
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
  getIdentityGovernanceEntitlementManagementAssignmentsMicrosoftGraphAdditionalAccessAccessPackageIdAccessPackageIdIncompatibleAccessPackageIdIncompatibleAccessPackageId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            accessPackageId: Schema.NullOr(Schema.String),
            incompatibleAccessPackageId: Schema.NullOr(Schema.String),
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
                  'expiredDateTime',
                  'schedule',
                  'state',
                  'status',
                  'accessPackage',
                  'assignmentPolicy',
                  'target',
                ]),
              ).check(Schema.isUnique()),
            ),
            $orderby: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'id desc',
                  'expiredDateTime',
                  'expiredDateTime desc',
                  'schedule',
                  'schedule desc',
                  'state',
                  'state desc',
                  'status',
                  'status desc',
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
                    MicrosoftGraphAccessPackageAssignmentSchema,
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
  getIdentityGovernanceEntitlementManagementAssignmentsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            on: MicrosoftGraphAccessPackageAssignmentFilterByCurrentUserOptionsSchema,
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
                  'expiredDateTime',
                  'schedule',
                  'state',
                  'status',
                  'accessPackage',
                  'assignmentPolicy',
                  'target',
                ]),
              ).check(Schema.isUnique()),
            ),
            $orderby: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'id desc',
                  'expiredDateTime',
                  'expiredDateTime desc',
                  'schedule',
                  'schedule desc',
                  'state',
                  'state desc',
                  'status',
                  'status desc',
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
                    MicrosoftGraphAccessPackageAssignmentSchema,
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
  getIdentityGovernanceEntitlementManagementAssignmentsAccessPackageAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accessPackageAssignment-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'expiredDateTime',
                'schedule',
                'state',
                'status',
                'accessPackage',
                'assignmentPolicy',
                'target',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'accessPackage', 'assignmentPolicy', 'target']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageAssignmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceEntitlementManagementAssignmentsAccessPackageAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ 'accessPackageAssignment-id': Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceEntitlementManagementAssignmentsAccessPackageAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accessPackageAssignment-id': Schema.String,
          body: MicrosoftGraphAccessPackageAssignmentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAssignmentsAccessPackageAssignmentIdAccessPackage:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageAssignment-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'isHidden',
                  'modifiedDateTime',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  '*',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentsAccessPackageAssignmentIdAssignmentPolicy:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageAssignment-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'allowedTargetScope',
                  'automaticRequestSettings',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'expiration',
                  'modifiedDateTime',
                  'requestApprovalSettings',
                  'requestorSettings',
                  'reviewSettings',
                  'specificAllowedTargets',
                  'accessPackage',
                  'catalog',
                  'questions',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'accessPackage', 'catalog', 'questions'])).check(
                Schema.isUnique(),
              ),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageAssignmentPolicySchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementAssignmentsAccessPackageAssignmentIdMicrosoftGraphReprocess:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(Schema.Struct({ 'accessPackageAssignment-id': Schema.String })),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentsAccessPackageAssignmentIdTarget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accessPackageAssignment-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'displayName',
                'email',
                'objectId',
                'onPremisesSecurityIdentifier',
                'principalName',
                'subjectType',
                'connectedOrganization',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'connectedOrganization'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageSubjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementCatalogs: t.procedure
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
                'catalogType',
                'catalogType desc',
                'createdDateTime',
                'createdDateTime desc',
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'isExternallyVisible',
                'isExternallyVisible desc',
                'modifiedDateTime',
                'modifiedDateTime desc',
                'state',
                'state desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'catalogType',
                'createdDateTime',
                'description',
                'displayName',
                'isExternallyVisible',
                'modifiedDateTime',
                'state',
                'accessPackages',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'accessPackages'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageCatalogCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceEntitlementManagementCatalogs: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageCatalogSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageCatalogSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementCatalogsCount: t.procedure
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
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accessPackageCatalog-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'catalogType',
                'createdDateTime',
                'description',
                'displayName',
                'isExternallyVisible',
                'modifiedDateTime',
                'state',
                'accessPackages',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'accessPackages'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageCatalogSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'accessPackageCatalog-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accessPackageCatalog-id': Schema.String,
          body: MicrosoftGraphAccessPackageCatalogSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageCatalogSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackages:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageCatalog-id': Schema.String,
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
                  'createdDateTime',
                  'createdDateTime desc',
                  'description',
                  'description desc',
                  'displayName',
                  'displayName desc',
                  'isHidden',
                  'isHidden desc',
                  'modifiedDateTime',
                  'modifiedDateTime desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'isHidden',
                  'modifiedDateTime',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  '*',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageCollectionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackages:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageCatalog-id': Schema.String,
            body: MicrosoftGraphAccessPackageSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageCatalog-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageCatalog-id': Schema.String,
            on: MicrosoftGraphAccessPackageFilterByCurrentUserOptionsSchema,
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
                  'createdDateTime',
                  'description',
                  'displayName',
                  'isHidden',
                  'modifiedDateTime',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ).check(Schema.isUnique()),
            ),
            $orderby: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'id desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'description',
                  'description desc',
                  'displayName',
                  'displayName desc',
                  'isHidden',
                  'isHidden desc',
                  'modifiedDateTime',
                  'modifiedDateTime desc',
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
                    MicrosoftGraphAccessPackageSchema,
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
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageCatalog-id': Schema.String,
            'accessPackage-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'isHidden',
                  'modifiedDateTime',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  '*',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageCatalog-id': Schema.String,
            'accessPackage-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageCatalog-id': Schema.String,
            'accessPackage-id': Schema.String,
            body: MicrosoftGraphAccessPackageSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAccessPackagesIncompatibleWith:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageCatalog-id': Schema.String,
            'accessPackage-id': Schema.String,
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
                  'createdDateTime',
                  'createdDateTime desc',
                  'description',
                  'description desc',
                  'displayName',
                  'displayName desc',
                  'isHidden',
                  'isHidden desc',
                  'modifiedDateTime',
                  'modifiedDateTime desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'isHidden',
                  'modifiedDateTime',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  '*',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageCollectionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAccessPackagesIncompatibleWithCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageCatalog-id': Schema.String,
            'accessPackage-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAccessPackagesIncompatibleWithAccessPackageId1:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageCatalog-id': Schema.String,
            'accessPackage-id': Schema.String,
            'accessPackage-id1': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'isHidden',
                  'modifiedDateTime',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  '*',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPolicies:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageCatalog-id': Schema.String,
            'accessPackage-id': Schema.String,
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
                  'allowedTargetScope',
                  'allowedTargetScope desc',
                  'automaticRequestSettings',
                  'automaticRequestSettings desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'description',
                  'description desc',
                  'displayName',
                  'displayName desc',
                  'expiration',
                  'expiration desc',
                  'modifiedDateTime',
                  'modifiedDateTime desc',
                  'requestApprovalSettings',
                  'requestApprovalSettings desc',
                  'requestorSettings',
                  'requestorSettings desc',
                  'reviewSettings',
                  'reviewSettings desc',
                  'specificAllowedTargets',
                  'specificAllowedTargets desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'allowedTargetScope',
                  'automaticRequestSettings',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'expiration',
                  'modifiedDateTime',
                  'requestApprovalSettings',
                  'requestorSettings',
                  'reviewSettings',
                  'specificAllowedTargets',
                  'accessPackage',
                  'catalog',
                  'questions',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'accessPackage', 'catalog', 'questions'])).check(
                Schema.isUnique(),
              ),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          MicrosoftGraphAccessPackageAssignmentPolicyCollectionResponseSchema,
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPolicies:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageCatalog-id': Schema.String,
            'accessPackage-id': Schema.String,
            body: MicrosoftGraphAccessPackageAssignmentPolicySchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageAssignmentPolicySchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageCatalog-id': Schema.String,
            'accessPackage-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageCatalog-id': Schema.String,
            'accessPackage-id': Schema.String,
            'accessPackageAssignmentPolicy-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'allowedTargetScope',
                  'automaticRequestSettings',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'expiration',
                  'modifiedDateTime',
                  'requestApprovalSettings',
                  'requestorSettings',
                  'reviewSettings',
                  'specificAllowedTargets',
                  'accessPackage',
                  'catalog',
                  'questions',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'accessPackage', 'catalog', 'questions'])).check(
                Schema.isUnique(),
              ),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageAssignmentPolicySchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageCatalog-id': Schema.String,
            'accessPackage-id': Schema.String,
            'accessPackageAssignmentPolicy-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageCatalog-id': Schema.String,
            'accessPackage-id': Schema.String,
            'accessPackageAssignmentPolicy-id': Schema.String,
            body: MicrosoftGraphAccessPackageAssignmentPolicySchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageAssignmentPolicySchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdAccessPackage:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageCatalog-id': Schema.String,
            'accessPackage-id': Schema.String,
            'accessPackageAssignmentPolicy-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'isHidden',
                  'modifiedDateTime',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  '*',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdCatalog:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageCatalog-id': Schema.String,
            'accessPackage-id': Schema.String,
            'accessPackageAssignmentPolicy-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'catalogType',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'isExternallyVisible',
                  'modifiedDateTime',
                  'state',
                  'accessPackages',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'accessPackages'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageCatalogSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestions:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageCatalog-id': Schema.String,
            'accessPackage-id': Schema.String,
            'accessPackageAssignmentPolicy-id': Schema.String,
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
                  'isAnswerEditable',
                  'isAnswerEditable desc',
                  'isRequired',
                  'isRequired desc',
                  'localizations',
                  'localizations desc',
                  'sequence',
                  'sequence desc',
                  'text',
                  'text desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'isAnswerEditable',
                  'isRequired',
                  'localizations',
                  'sequence',
                  'text',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageQuestionCollectionResponseSchema),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestions:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageCatalog-id': Schema.String,
            'accessPackage-id': Schema.String,
            'accessPackageAssignmentPolicy-id': Schema.String,
            body: MicrosoftGraphAccessPackageQuestionSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageQuestionSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageCatalog-id': Schema.String,
            'accessPackage-id': Schema.String,
            'accessPackageAssignmentPolicy-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageCatalog-id': Schema.String,
            'accessPackage-id': Schema.String,
            'accessPackageAssignmentPolicy-id': Schema.String,
            'accessPackageQuestion-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'isAnswerEditable',
                  'isRequired',
                  'localizations',
                  'sequence',
                  'text',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageQuestionSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageCatalog-id': Schema.String,
            'accessPackage-id': Schema.String,
            'accessPackageAssignmentPolicy-id': Schema.String,
            'accessPackageQuestion-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageCatalog-id': Schema.String,
            'accessPackage-id': Schema.String,
            'accessPackageAssignmentPolicy-id': Schema.String,
            'accessPackageQuestion-id': Schema.String,
            body: MicrosoftGraphAccessPackageQuestionSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageQuestionSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdCatalog:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageCatalog-id': Schema.String,
            'accessPackage-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'catalogType',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'isExternallyVisible',
                  'modifiedDateTime',
                  'state',
                  'accessPackages',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'accessPackages'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageCatalogSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleAccessPackages:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageCatalog-id': Schema.String,
            'accessPackage-id': Schema.String,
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
                  'createdDateTime',
                  'createdDateTime desc',
                  'description',
                  'description desc',
                  'displayName',
                  'displayName desc',
                  'isHidden',
                  'isHidden desc',
                  'modifiedDateTime',
                  'modifiedDateTime desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'isHidden',
                  'modifiedDateTime',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  '*',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAccessPackageCollectionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleAccessPackagesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageCatalog-id': Schema.String,
            'accessPackage-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleAccessPackagesRef:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageCatalog-id': Schema.String,
            'accessPackage-id': Schema.String,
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
                  'createdDateTime',
                  'createdDateTime desc',
                  'description',
                  'description desc',
                  'displayName',
                  'displayName desc',
                  'isHidden',
                  'isHidden desc',
                  'modifiedDateTime',
                  'modifiedDateTime desc',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(StringCollectionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleAccessPackagesRef:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageCatalog-id': Schema.String,
            'accessPackage-id': Schema.String,
            '@odata.id': Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleAccessPackagesAccessPackageId1Ref:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageCatalog-id': Schema.String,
            'accessPackage-id': Schema.String,
            'accessPackage-id1': Schema.String,
            '@id': Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleGroups:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageCatalog-id': Schema.String,
            'accessPackage-id': Schema.String,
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
                  'assignedLabels',
                  'assignedLabels desc',
                  'assignedLicenses',
                  'assignedLicenses desc',
                  'classification',
                  'classification desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'description',
                  'description desc',
                  'displayName',
                  'displayName desc',
                  'expirationDateTime',
                  'expirationDateTime desc',
                  'groupTypes',
                  'groupTypes desc',
                  'hasMembersWithLicenseErrors',
                  'hasMembersWithLicenseErrors desc',
                  'isAssignableToRole',
                  'isAssignableToRole desc',
                  'licenseProcessingState',
                  'licenseProcessingState desc',
                  'mail',
                  'mail desc',
                  'mailEnabled',
                  'mailEnabled desc',
                  'mailNickname',
                  'mailNickname desc',
                  'membershipRule',
                  'membershipRule desc',
                  'membershipRuleProcessingState',
                  'membershipRuleProcessingState desc',
                  'onPremisesDomainName',
                  'onPremisesDomainName desc',
                  'onPremisesLastSyncDateTime',
                  'onPremisesLastSyncDateTime desc',
                  'onPremisesNetBiosName',
                  'onPremisesNetBiosName desc',
                  'onPremisesProvisioningErrors',
                  'onPremisesProvisioningErrors desc',
                  'onPremisesSamAccountName',
                  'onPremisesSamAccountName desc',
                  'onPremisesSecurityIdentifier',
                  'onPremisesSecurityIdentifier desc',
                  'onPremisesSyncEnabled',
                  'onPremisesSyncEnabled desc',
                  'preferredDataLocation',
                  'preferredDataLocation desc',
                  'preferredLanguage',
                  'preferredLanguage desc',
                  'proxyAddresses',
                  'proxyAddresses desc',
                  'renewedDateTime',
                  'renewedDateTime desc',
                  'securityEnabled',
                  'securityEnabled desc',
                  'securityIdentifier',
                  'securityIdentifier desc',
                  'theme',
                  'theme desc',
                  'visibility',
                  'visibility desc',
                  'allowExternalSenders',
                  'allowExternalSenders desc',
                  'autoSubscribeNewMembers',
                  'autoSubscribeNewMembers desc',
                  'hideFromAddressLists',
                  'hideFromAddressLists desc',
                  'hideFromOutlookClients',
                  'hideFromOutlookClients desc',
                  'isSubscribedByMail',
                  'isSubscribedByMail desc',
                  'unseenCount',
                  'unseenCount desc',
                  'isArchived',
                  'isArchived desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'deletedDateTime',
                  'assignedLabels',
                  'assignedLicenses',
                  'classification',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'expirationDateTime',
                  'groupTypes',
                  'hasMembersWithLicenseErrors',
                  'isAssignableToRole',
                  'licenseProcessingState',
                  'mail',
                  'mailEnabled',
                  'mailNickname',
                  'membershipRule',
                  'membershipRuleProcessingState',
                  'onPremisesDomainName',
                  'onPremisesLastSyncDateTime',
                  'onPremisesNetBiosName',
                  'onPremisesProvisioningErrors',
                  'onPremisesSamAccountName',
                  'onPremisesSecurityIdentifier',
                  'onPremisesSyncEnabled',
                  'preferredDataLocation',
                  'preferredLanguage',
                  'proxyAddresses',
                  'renewedDateTime',
                  'securityEnabled',
                  'securityIdentifier',
                  'theme',
                  'visibility',
                  'allowExternalSenders',
                  'autoSubscribeNewMembers',
                  'hideFromAddressLists',
                  'hideFromOutlookClients',
                  'isSubscribedByMail',
                  'unseenCount',
                  'isArchived',
                  'appRoleAssignments',
                  'createdOnBehalfOf',
                  'memberOf',
                  'members',
                  'membersWithLicenseErrors',
                  'owners',
                  'permissionGrants',
                  'settings',
                  'transitiveMemberOf',
                  'transitiveMembers',
                  'acceptedSenders',
                  'calendar',
                  'calendarView',
                  'conversations',
                  'events',
                  'rejectedSenders',
                  'threads',
                  'drive',
                  'drives',
                  'sites',
                  'extensions',
                  'groupLifecyclePolicies',
                  'planner',
                  'onenote',
                  'photo',
                  'photos',
                  'team',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  '*',
                  'appRoleAssignments',
                  'createdOnBehalfOf',
                  'memberOf',
                  'members',
                  'membersWithLicenseErrors',
                  'owners',
                  'permissionGrants',
                  'settings',
                  'transitiveMemberOf',
                  'transitiveMembers',
                  'acceptedSenders',
                  'calendar',
                  'calendarView',
                  'conversations',
                  'events',
                  'rejectedSenders',
                  'threads',
                  'drive',
                  'drives',
                  'sites',
                  'extensions',
                  'groupLifecyclePolicies',
                  'planner',
                  'onenote',
                  'photo',
                  'photos',
                  'team',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphGroupCollectionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleGroupsCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageCatalog-id': Schema.String,
            'accessPackage-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleGroupsRef:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageCatalog-id': Schema.String,
            'accessPackage-id': Schema.String,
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
                  'assignedLabels',
                  'assignedLabels desc',
                  'assignedLicenses',
                  'assignedLicenses desc',
                  'classification',
                  'classification desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'description',
                  'description desc',
                  'displayName',
                  'displayName desc',
                  'expirationDateTime',
                  'expirationDateTime desc',
                  'groupTypes',
                  'groupTypes desc',
                  'hasMembersWithLicenseErrors',
                  'hasMembersWithLicenseErrors desc',
                  'isAssignableToRole',
                  'isAssignableToRole desc',
                  'licenseProcessingState',
                  'licenseProcessingState desc',
                  'mail',
                  'mail desc',
                  'mailEnabled',
                  'mailEnabled desc',
                  'mailNickname',
                  'mailNickname desc',
                  'membershipRule',
                  'membershipRule desc',
                  'membershipRuleProcessingState',
                  'membershipRuleProcessingState desc',
                  'onPremisesDomainName',
                  'onPremisesDomainName desc',
                  'onPremisesLastSyncDateTime',
                  'onPremisesLastSyncDateTime desc',
                  'onPremisesNetBiosName',
                  'onPremisesNetBiosName desc',
                  'onPremisesProvisioningErrors',
                  'onPremisesProvisioningErrors desc',
                  'onPremisesSamAccountName',
                  'onPremisesSamAccountName desc',
                  'onPremisesSecurityIdentifier',
                  'onPremisesSecurityIdentifier desc',
                  'onPremisesSyncEnabled',
                  'onPremisesSyncEnabled desc',
                  'preferredDataLocation',
                  'preferredDataLocation desc',
                  'preferredLanguage',
                  'preferredLanguage desc',
                  'proxyAddresses',
                  'proxyAddresses desc',
                  'renewedDateTime',
                  'renewedDateTime desc',
                  'securityEnabled',
                  'securityEnabled desc',
                  'securityIdentifier',
                  'securityIdentifier desc',
                  'theme',
                  'theme desc',
                  'visibility',
                  'visibility desc',
                  'allowExternalSenders',
                  'allowExternalSenders desc',
                  'autoSubscribeNewMembers',
                  'autoSubscribeNewMembers desc',
                  'hideFromAddressLists',
                  'hideFromAddressLists desc',
                  'hideFromOutlookClients',
                  'hideFromOutlookClients desc',
                  'isSubscribedByMail',
                  'isSubscribedByMail desc',
                  'unseenCount',
                  'unseenCount desc',
                  'isArchived',
                  'isArchived desc',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(StringCollectionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleGroupsRef:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageCatalog-id': Schema.String,
            'accessPackage-id': Schema.String,
            '@odata.id': Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleGroupsGroupIdRef:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageCatalog-id': Schema.String,
            'accessPackage-id': Schema.String,
            'group-id': Schema.String,
            '@id': Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdMicrosoftGraphGetApplicablePolicyRequirements:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'accessPackageCatalog-id': Schema.String,
            'accessPackage-id': Schema.String,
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
                    MicrosoftGraphAccessPackageAssignmentRequestRequirementsSchema,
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementConnectedOrganizations: t.procedure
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
                'createdDateTime',
                'createdDateTime desc',
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'identitySources',
                'identitySources desc',
                'modifiedDateTime',
                'modifiedDateTime desc',
                'state',
                'state desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdDateTime',
                'description',
                'displayName',
                'identitySources',
                'modifiedDateTime',
                'state',
                'externalSponsors',
                'internalSponsors',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'externalSponsors', 'internalSponsors'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphConnectedOrganizationCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceEntitlementManagementConnectedOrganizations: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphConnectedOrganizationSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphConnectedOrganizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementConnectedOrganizationsCount: t.procedure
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
  getIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'connectedOrganization-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'identitySources',
                  'modifiedDateTime',
                  'state',
                  'externalSponsors',
                  'internalSponsors',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'externalSponsors', 'internalSponsors'])).check(
                Schema.isUnique(),
              ),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphConnectedOrganizationSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(Schema.Struct({ 'connectedOrganization-id': Schema.String })),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'connectedOrganization-id': Schema.String,
            body: MicrosoftGraphConnectedOrganizationSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphConnectedOrganizationSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsors:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'connectedOrganization-id': Schema.String,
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
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsors:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'connectedOrganization-id': Schema.String,
            body: MicrosoftGraphDirectoryObjectSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDirectoryObjectSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsorsCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'connectedOrganization-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsorsRef:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'connectedOrganization-id': Schema.String,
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
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsorsRef:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'connectedOrganization-id': Schema.String,
            '@odata.id': Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsorsMicrosoftGraphGetAvailableExtensionProperties:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'connectedOrganization-id': Schema.String,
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
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsorsMicrosoftGraphGetByIds:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'connectedOrganization-id': Schema.String,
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
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsorsMicrosoftGraphValidateProperties:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'connectedOrganization-id': Schema.String,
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
  deleteIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsorsDirectoryObjectIdRef:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'connectedOrganization-id': Schema.String,
            'directoryObject-id': Schema.String,
            '@id': Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsors:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'connectedOrganization-id': Schema.String,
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
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsors:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'connectedOrganization-id': Schema.String,
            body: MicrosoftGraphDirectoryObjectSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDirectoryObjectSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsorsCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'connectedOrganization-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsorsRef:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'connectedOrganization-id': Schema.String,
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
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsorsRef:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'connectedOrganization-id': Schema.String,
            '@odata.id': Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsorsMicrosoftGraphGetAvailableExtensionProperties:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'connectedOrganization-id': Schema.String,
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
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsorsMicrosoftGraphGetByIds:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'connectedOrganization-id': Schema.String,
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
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsorsMicrosoftGraphValidateProperties:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'connectedOrganization-id': Schema.String,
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
  deleteIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsorsDirectoryObjectIdRef:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'connectedOrganization-id': Schema.String,
            'directoryObject-id': Schema.String,
            '@id': Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'durationUntilExternalUserDeletedAfterBlocked',
                'externalUserLifecycleAction',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEntitlementManagementSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceEntitlementManagementSettings: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIdentityGovernanceEntitlementManagementSettings: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphEntitlementManagementSettingsSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEntitlementManagementSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUse: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'agreementAcceptances', 'agreements'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'agreementAcceptances', 'agreements'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTermsOfUseContainerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceTermsOfUse: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIdentityGovernanceTermsOfUse: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphTermsOfUseContainerSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTermsOfUseContainerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementAcceptances: t.procedure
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
                'agreementFileId',
                'agreementFileId desc',
                'agreementId',
                'agreementId desc',
                'deviceDisplayName',
                'deviceDisplayName desc',
                'deviceId',
                'deviceId desc',
                'deviceOSType',
                'deviceOSType desc',
                'deviceOSVersion',
                'deviceOSVersion desc',
                'expirationDateTime',
                'expirationDateTime desc',
                'recordedDateTime',
                'recordedDateTime desc',
                'state',
                'state desc',
                'userDisplayName',
                'userDisplayName desc',
                'userEmail',
                'userEmail desc',
                'userId',
                'userId desc',
                'userPrincipalName',
                'userPrincipalName desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'agreementFileId',
                'agreementId',
                'deviceDisplayName',
                'deviceId',
                'deviceOSType',
                'deviceOSVersion',
                'expirationDateTime',
                'recordedDateTime',
                'state',
                'userDisplayName',
                'userEmail',
                'userId',
                'userPrincipalName',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementAcceptanceCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceTermsOfUseAgreementAcceptances: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphAgreementAcceptanceSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementAcceptanceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementAcceptancesCount: t.procedure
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
  getIdentityGovernanceTermsOfUseAgreementAcceptancesAgreementAcceptanceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreementAcceptance-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'agreementFileId',
                'agreementId',
                'deviceDisplayName',
                'deviceId',
                'deviceOSType',
                'deviceOSVersion',
                'expirationDateTime',
                'recordedDateTime',
                'state',
                'userDisplayName',
                'userEmail',
                'userId',
                'userPrincipalName',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementAcceptanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceTermsOfUseAgreementAcceptancesAgreementAcceptanceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'agreementAcceptance-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceTermsOfUseAgreementAcceptancesAgreementAcceptanceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreementAcceptance-id': Schema.String,
          body: MicrosoftGraphAgreementAcceptanceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementAcceptanceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreements: t.procedure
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
                'displayName',
                'displayName desc',
                'isPerDeviceAcceptanceRequired',
                'isPerDeviceAcceptanceRequired desc',
                'isViewingBeforeAcceptanceRequired',
                'isViewingBeforeAcceptanceRequired desc',
                'termsExpiration',
                'termsExpiration desc',
                'userReacceptRequiredFrequency',
                'userReacceptRequiredFrequency desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'displayName',
                'isPerDeviceAcceptanceRequired',
                'isViewingBeforeAcceptanceRequired',
                'termsExpiration',
                'userReacceptRequiredFrequency',
                'acceptances',
                'file',
                'files',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'acceptances', 'file', 'files'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceTermsOfUseAgreements: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphAgreementSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementsCount: t.procedure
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
  getIdentityGovernanceTermsOfUseAgreementsAgreementId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreement-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'displayName',
                'isPerDeviceAcceptanceRequired',
                'isViewingBeforeAcceptanceRequired',
                'termsExpiration',
                'userReacceptRequiredFrequency',
                'acceptances',
                'file',
                'files',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'acceptances', 'file', 'files'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceTermsOfUseAgreementsAgreementId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'agreement-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceTermsOfUseAgreementsAgreementId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'agreement-id': Schema.String, body: MicrosoftGraphAgreementSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdAcceptances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreement-id': Schema.String,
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
                'agreementFileId',
                'agreementFileId desc',
                'agreementId',
                'agreementId desc',
                'deviceDisplayName',
                'deviceDisplayName desc',
                'deviceId',
                'deviceId desc',
                'deviceOSType',
                'deviceOSType desc',
                'deviceOSVersion',
                'deviceOSVersion desc',
                'expirationDateTime',
                'expirationDateTime desc',
                'recordedDateTime',
                'recordedDateTime desc',
                'state',
                'state desc',
                'userDisplayName',
                'userDisplayName desc',
                'userEmail',
                'userEmail desc',
                'userId',
                'userId desc',
                'userPrincipalName',
                'userPrincipalName desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'agreementFileId',
                'agreementId',
                'deviceDisplayName',
                'deviceId',
                'deviceOSType',
                'deviceOSVersion',
                'expirationDateTime',
                'recordedDateTime',
                'state',
                'userDisplayName',
                'userEmail',
                'userId',
                'userPrincipalName',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementAcceptanceCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceTermsOfUseAgreementsAgreementIdAcceptances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreement-id': Schema.String,
          body: MicrosoftGraphAgreementAcceptanceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementAcceptanceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdAcceptancesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreement-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdAcceptancesAgreementAcceptanceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreement-id': Schema.String,
          'agreementAcceptance-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'agreementFileId',
                'agreementId',
                'deviceDisplayName',
                'deviceId',
                'deviceOSType',
                'deviceOSVersion',
                'expirationDateTime',
                'recordedDateTime',
                'state',
                'userDisplayName',
                'userEmail',
                'userId',
                'userPrincipalName',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementAcceptanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceTermsOfUseAgreementsAgreementIdAcceptancesAgreementAcceptanceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'agreement-id': Schema.String, 'agreementAcceptance-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceTermsOfUseAgreementsAgreementIdAcceptancesAgreementAcceptanceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'agreement-id': Schema.String,
            'agreementAcceptance-id': Schema.String,
            body: MicrosoftGraphAgreementAcceptanceSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementAcceptanceSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreement-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdDateTime',
                'displayName',
                'fileData',
                'fileName',
                'isDefault',
                'isMajorVersion',
                'language',
                'localizations',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'localizations'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementFileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceTermsOfUseAgreementsAgreementIdFile: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'agreement-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceTermsOfUseAgreementsAgreementIdFile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'agreement-id': Schema.String, body: MicrosoftGraphAgreementFileSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementFileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreement-id': Schema.String,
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
                'createdDateTime',
                'createdDateTime desc',
                'displayName',
                'displayName desc',
                'fileData',
                'fileData desc',
                'fileName',
                'fileName desc',
                'isDefault',
                'isDefault desc',
                'isMajorVersion',
                'isMajorVersion desc',
                'language',
                'language desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdDateTime',
                'displayName',
                'fileData',
                'fileName',
                'isDefault',
                'isMajorVersion',
                'language',
                'versions',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'versions'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphAgreementFileLocalizationCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreement-id': Schema.String,
          body: MicrosoftGraphAgreementFileLocalizationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementFileLocalizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreement-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'agreement-id': Schema.String,
            'agreementFileLocalization-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'createdDateTime',
                  'displayName',
                  'fileData',
                  'fileName',
                  'isDefault',
                  'isMajorVersion',
                  'language',
                  'versions',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'versions'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementFileLocalizationSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'agreement-id': Schema.String,
            'agreementFileLocalization-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'agreement-id': Schema.String,
            'agreementFileLocalization-id': Schema.String,
            body: MicrosoftGraphAgreementFileLocalizationSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementFileLocalizationSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersions:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'agreement-id': Schema.String,
            'agreementFileLocalization-id': Schema.String,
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
                  'createdDateTime',
                  'createdDateTime desc',
                  'displayName',
                  'displayName desc',
                  'fileData',
                  'fileData desc',
                  'fileName',
                  'fileName desc',
                  'isDefault',
                  'isDefault desc',
                  'isMajorVersion',
                  'isMajorVersion desc',
                  'language',
                  'language desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'createdDateTime',
                  'displayName',
                  'fileData',
                  'fileName',
                  'isDefault',
                  'isMajorVersion',
                  'language',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementFileVersionCollectionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersions:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'agreement-id': Schema.String,
            'agreementFileLocalization-id': Schema.String,
            body: MicrosoftGraphAgreementFileVersionSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementFileVersionSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersionsCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'agreement-id': Schema.String,
            'agreementFileLocalization-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'agreement-id': Schema.String,
            'agreementFileLocalization-id': Schema.String,
            'agreementFileVersion-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'createdDateTime',
                  'displayName',
                  'fileData',
                  'fileName',
                  'isDefault',
                  'isMajorVersion',
                  'language',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementFileVersionSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'agreement-id': Schema.String,
            'agreementFileLocalization-id': Schema.String,
            'agreementFileVersion-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'agreement-id': Schema.String,
            'agreementFileLocalization-id': Schema.String,
            'agreementFileVersion-id': Schema.String,
            body: MicrosoftGraphAgreementFileVersionSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementFileVersionSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreement-id': Schema.String,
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
                'createdDateTime',
                'createdDateTime desc',
                'displayName',
                'displayName desc',
                'fileData',
                'fileData desc',
                'fileName',
                'fileName desc',
                'isDefault',
                'isDefault desc',
                'isMajorVersion',
                'isMajorVersion desc',
                'language',
                'language desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdDateTime',
                'displayName',
                'fileData',
                'fileName',
                'isDefault',
                'isMajorVersion',
                'language',
                'versions',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'versions'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphAgreementFileLocalizationCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceTermsOfUseAgreementsAgreementIdFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreement-id': Schema.String,
          body: MicrosoftGraphAgreementFileLocalizationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementFileLocalizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreement-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreement-id': Schema.String,
          'agreementFileLocalization-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdDateTime',
                'displayName',
                'fileData',
                'fileName',
                'isDefault',
                'isMajorVersion',
                'language',
                'versions',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'versions'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementFileLocalizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'agreement-id': Schema.String,
            'agreementFileLocalization-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'agreement-id': Schema.String,
            'agreementFileLocalization-id': Schema.String,
            body: MicrosoftGraphAgreementFileLocalizationSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementFileLocalizationSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationIdVersions:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'agreement-id': Schema.String,
            'agreementFileLocalization-id': Schema.String,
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
                  'createdDateTime',
                  'createdDateTime desc',
                  'displayName',
                  'displayName desc',
                  'fileData',
                  'fileData desc',
                  'fileName',
                  'fileName desc',
                  'isDefault',
                  'isDefault desc',
                  'isMajorVersion',
                  'isMajorVersion desc',
                  'language',
                  'language desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'createdDateTime',
                  'displayName',
                  'fileData',
                  'fileName',
                  'isDefault',
                  'isMajorVersion',
                  'language',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementFileVersionCollectionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationIdVersions:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'agreement-id': Schema.String,
            'agreementFileLocalization-id': Schema.String,
            body: MicrosoftGraphAgreementFileVersionSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementFileVersionSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationIdVersionsCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'agreement-id': Schema.String,
            'agreementFileLocalization-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'agreement-id': Schema.String,
            'agreementFileLocalization-id': Schema.String,
            'agreementFileVersion-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'createdDateTime',
                  'displayName',
                  'fileData',
                  'fileName',
                  'isDefault',
                  'isMajorVersion',
                  'language',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementFileVersionSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'agreement-id': Schema.String,
            'agreementFileLocalization-id': Schema.String,
            'agreementFileVersion-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'agreement-id': Schema.String,
            'agreementFileLocalization-id': Schema.String,
            'agreementFileVersion-id': Schema.String,
            body: MicrosoftGraphAgreementFileVersionSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementFileVersionSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
