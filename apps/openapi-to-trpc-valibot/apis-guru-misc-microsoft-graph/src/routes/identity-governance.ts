import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(
              v.picklist(['accessReviews', 'appConsent', 'termsOfUse', 'entitlementManagement']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(
              v.picklist([
                '*',
                'accessReviews',
                'appConsent',
                'termsOfUse',
                'entitlementManagement',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphIdentityGovernanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernance: t.procedure
    .input(MicrosoftGraphIdentityGovernanceSchema)
    .output(MicrosoftGraphIdentityGovernanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAccessReviews: t.procedure
    .input(
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(v.picklist(['id', 'definitions', 'historyDefinitions'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'definitions', 'historyDefinitions'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphAccessReviewSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceAccessReviews: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIdentityGovernanceAccessReviews: t.procedure
    .input(MicrosoftGraphAccessReviewSetSchema)
    .output(MicrosoftGraphAccessReviewSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAccessReviewsDefinitions: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'instances'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphAccessReviewScheduleDefinitionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceAccessReviewsDefinitions: t.procedure
    .input(MicrosoftGraphAccessReviewScheduleDefinitionSchema)
    .output(MicrosoftGraphAccessReviewScheduleDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAccessReviewsDefinitionsCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAccessReviewsDefinitionsMicrosoftGraphFilterByCurrentUserOnOn: t.procedure
    .input(
      v.object({
        on: MicrosoftGraphAccessReviewScheduleDefinitionFilterByCurrentUserOptionsSchema,
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        BaseCollectionPaginationCountResponseSchema,
        v.partial(
          v.object({
            value: v.array(
              v.union([
                MicrosoftGraphAccessReviewScheduleDefinitionSchema,
                v.nullable(v.object({})),
              ]),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionId: t.procedure
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'instances'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphAccessReviewScheduleDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionId: t.procedure
    .input(v.object({ 'accessReviewScheduleDefinition-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionId: t.procedure
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        body: MicrosoftGraphAccessReviewScheduleDefinitionSchema,
      }),
    )
    .output(MicrosoftGraphAccessReviewScheduleDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstances:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'contactedReviewers', 'decisions', 'stages'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessReviewInstanceCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstances:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          body: MicrosoftGraphAccessReviewInstanceSchema,
        }),
      )
      .output(MicrosoftGraphAccessReviewInstanceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesCount:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          on: MicrosoftGraphAccessReviewInstanceFilterByCurrentUserOptionsSchema,
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(
        v.intersect([
          BaseCollectionPaginationCountResponseSchema,
          v.partial(
            v.object({
              value: v.array(
                v.union([MicrosoftGraphAccessReviewInstanceSchema, v.nullable(v.object({}))]),
              ),
            }),
          ),
        ]),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceId:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          'accessReviewInstance-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'contactedReviewers', 'decisions', 'stages'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessReviewInstanceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceId:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          'accessReviewInstance-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceId:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          'accessReviewInstance-id': v.string(),
          body: MicrosoftGraphAccessReviewInstanceSchema,
        }),
      )
      .output(MicrosoftGraphAccessReviewInstanceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdContactedReviewers:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          'accessReviewInstance-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'id desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'displayName',
                  'displayName desc',
                  'userPrincipalName',
                  'userPrincipalName desc',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'createdDateTime', 'displayName', 'userPrincipalName'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessReviewReviewerCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdContactedReviewers:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          'accessReviewInstance-id': v.string(),
          body: MicrosoftGraphAccessReviewReviewerSchema,
        }),
      )
      .output(MicrosoftGraphAccessReviewReviewerSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdContactedReviewersCount:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          'accessReviewInstance-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdContactedReviewersAccessReviewReviewerId:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          'accessReviewInstance-id': v.string(),
          'accessReviewReviewer-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'createdDateTime', 'displayName', 'userPrincipalName'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessReviewReviewerSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdContactedReviewersAccessReviewReviewerId:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          'accessReviewInstance-id': v.string(),
          'accessReviewReviewer-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdContactedReviewersAccessReviewReviewerId:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          'accessReviewInstance-id': v.string(),
          'accessReviewReviewer-id': v.string(),
          body: MicrosoftGraphAccessReviewReviewerSchema,
        }),
      )
      .output(MicrosoftGraphAccessReviewReviewerSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdDecisions:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          'accessReviewInstance-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessReviewInstanceDecisionItemCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdDecisions:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          'accessReviewInstance-id': v.string(),
          body: MicrosoftGraphAccessReviewInstanceDecisionItemSchema,
        }),
      )
      .output(MicrosoftGraphAccessReviewInstanceDecisionItemSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdDecisionsCount:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          'accessReviewInstance-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdDecisionsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          'accessReviewInstance-id': v.string(),
          on: MicrosoftGraphAccessReviewInstanceDecisionItemFilterByCurrentUserOptionsSchema,
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(
        v.intersect([
          BaseCollectionPaginationCountResponseSchema,
          v.partial(
            v.object({
              value: v.array(
                v.union([
                  MicrosoftGraphAccessReviewInstanceDecisionItemSchema,
                  v.nullable(v.object({})),
                ]),
              ),
            }),
          ),
        ]),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdDecisionsAccessReviewInstanceDecisionItemId:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          'accessReviewInstance-id': v.string(),
          'accessReviewInstanceDecisionItem-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessReviewInstanceDecisionItemSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdDecisionsAccessReviewInstanceDecisionItemId:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          'accessReviewInstance-id': v.string(),
          'accessReviewInstanceDecisionItem-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdDecisionsAccessReviewInstanceDecisionItemId:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          'accessReviewInstance-id': v.string(),
          'accessReviewInstanceDecisionItem-id': v.string(),
          body: MicrosoftGraphAccessReviewInstanceDecisionItemSchema,
        }),
      )
      .output(MicrosoftGraphAccessReviewInstanceDecisionItemSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdMicrosoftGraphAcceptRecommendations:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          'accessReviewInstance-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdMicrosoftGraphApplyDecisions:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          'accessReviewInstance-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdMicrosoftGraphBatchRecordDecisions:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          'accessReviewInstance-id': v.string(),
          decision: v.optional(v.nullable(v.string())),
          justification: v.optional(v.nullable(v.string())),
          principalId: v.optional(v.nullable(v.string())),
          resourceId: v.optional(v.nullable(v.string())),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdMicrosoftGraphResetDecisions:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          'accessReviewInstance-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdMicrosoftGraphSendReminder:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          'accessReviewInstance-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdMicrosoftGraphStop:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          'accessReviewInstance-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStages:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          'accessReviewInstance-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'endDateTime',
                  'fallbackReviewers',
                  'reviewers',
                  'startDateTime',
                  'status',
                  'decisions',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'decisions'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessReviewStageCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStages:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          'accessReviewInstance-id': v.string(),
          body: MicrosoftGraphAccessReviewStageSchema,
        }),
      )
      .output(MicrosoftGraphAccessReviewStageSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesCount:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          'accessReviewInstance-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          'accessReviewInstance-id': v.string(),
          on: MicrosoftGraphAccessReviewStageFilterByCurrentUserOptionsSchema,
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'endDateTime',
                  'fallbackReviewers',
                  'reviewers',
                  'startDateTime',
                  'status',
                  'decisions',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(
        v.intersect([
          BaseCollectionPaginationCountResponseSchema,
          v.partial(
            v.object({
              value: v.array(
                v.union([MicrosoftGraphAccessReviewStageSchema, v.nullable(v.object({}))]),
              ),
            }),
          ),
        ]),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageId:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          'accessReviewInstance-id': v.string(),
          'accessReviewStage-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'endDateTime',
                  'fallbackReviewers',
                  'reviewers',
                  'startDateTime',
                  'status',
                  'decisions',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'decisions'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessReviewStageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageId:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          'accessReviewInstance-id': v.string(),
          'accessReviewStage-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageId:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          'accessReviewInstance-id': v.string(),
          'accessReviewStage-id': v.string(),
          body: MicrosoftGraphAccessReviewStageSchema,
        }),
      )
      .output(MicrosoftGraphAccessReviewStageSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageIdDecisions:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          'accessReviewInstance-id': v.string(),
          'accessReviewStage-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessReviewInstanceDecisionItemCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageIdDecisions:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          'accessReviewInstance-id': v.string(),
          'accessReviewStage-id': v.string(),
          body: MicrosoftGraphAccessReviewInstanceDecisionItemSchema,
        }),
      )
      .output(MicrosoftGraphAccessReviewInstanceDecisionItemSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageIdDecisionsCount:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          'accessReviewInstance-id': v.string(),
          'accessReviewStage-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageIdDecisionsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          'accessReviewInstance-id': v.string(),
          'accessReviewStage-id': v.string(),
          on: MicrosoftGraphAccessReviewInstanceDecisionItemFilterByCurrentUserOptionsSchema,
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(
        v.intersect([
          BaseCollectionPaginationCountResponseSchema,
          v.partial(
            v.object({
              value: v.array(
                v.union([
                  MicrosoftGraphAccessReviewInstanceDecisionItemSchema,
                  v.nullable(v.object({})),
                ]),
              ),
            }),
          ),
        ]),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageIdDecisionsAccessReviewInstanceDecisionItemId:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          'accessReviewInstance-id': v.string(),
          'accessReviewStage-id': v.string(),
          'accessReviewInstanceDecisionItem-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessReviewInstanceDecisionItemSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageIdDecisionsAccessReviewInstanceDecisionItemId:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          'accessReviewInstance-id': v.string(),
          'accessReviewStage-id': v.string(),
          'accessReviewInstanceDecisionItem-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageIdDecisionsAccessReviewInstanceDecisionItemId:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          'accessReviewInstance-id': v.string(),
          'accessReviewStage-id': v.string(),
          'accessReviewInstanceDecisionItem-id': v.string(),
          body: MicrosoftGraphAccessReviewInstanceDecisionItemSchema,
        }),
      )
      .output(MicrosoftGraphAccessReviewInstanceDecisionItemSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageIdMicrosoftGraphStop:
    t.procedure
      .input(
        v.object({
          'accessReviewScheduleDefinition-id': v.string(),
          'accessReviewInstance-id': v.string(),
          'accessReviewStage-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdMicrosoftGraphStop:
    t.procedure
      .input(v.object({ 'accessReviewScheduleDefinition-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsHistoryDefinitions: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'instances'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphAccessReviewHistoryDefinitionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceAccessReviewsHistoryDefinitions: t.procedure
    .input(MicrosoftGraphAccessReviewHistoryDefinitionSchema)
    .output(MicrosoftGraphAccessReviewHistoryDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAccessReviewsHistoryDefinitionsCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionId: t.procedure
    .input(
      v.object({
        'accessReviewHistoryDefinition-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'instances'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphAccessReviewHistoryDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionId:
    t.procedure.input(v.object({ 'accessReviewHistoryDefinition-id': v.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionId: t.procedure
    .input(
      v.object({
        'accessReviewHistoryDefinition-id': v.string(),
        body: MicrosoftGraphAccessReviewHistoryDefinitionSchema,
      }),
    )
    .output(MicrosoftGraphAccessReviewHistoryDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionIdInstances:
    t.procedure
      .input(
        v.object({
          'accessReviewHistoryDefinition-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'downloadUri',
                  'expirationDateTime',
                  'fulfilledDateTime',
                  'reviewHistoryPeriodEndDateTime',
                  'reviewHistoryPeriodStartDateTime',
                  'runDateTime',
                  'status',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessReviewHistoryInstanceCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionIdInstances:
    t.procedure
      .input(
        v.object({
          'accessReviewHistoryDefinition-id': v.string(),
          body: MicrosoftGraphAccessReviewHistoryInstanceSchema,
        }),
      )
      .output(MicrosoftGraphAccessReviewHistoryInstanceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionIdInstancesCount:
    t.procedure
      .input(
        v.object({
          'accessReviewHistoryDefinition-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionIdInstancesAccessReviewHistoryInstanceId:
    t.procedure
      .input(
        v.object({
          'accessReviewHistoryDefinition-id': v.string(),
          'accessReviewHistoryInstance-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'downloadUri',
                  'expirationDateTime',
                  'fulfilledDateTime',
                  'reviewHistoryPeriodEndDateTime',
                  'reviewHistoryPeriodStartDateTime',
                  'runDateTime',
                  'status',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessReviewHistoryInstanceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionIdInstancesAccessReviewHistoryInstanceId:
    t.procedure
      .input(
        v.object({
          'accessReviewHistoryDefinition-id': v.string(),
          'accessReviewHistoryInstance-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionIdInstancesAccessReviewHistoryInstanceId:
    t.procedure
      .input(
        v.object({
          'accessReviewHistoryDefinition-id': v.string(),
          'accessReviewHistoryInstance-id': v.string(),
          body: MicrosoftGraphAccessReviewHistoryInstanceSchema,
        }),
      )
      .output(MicrosoftGraphAccessReviewHistoryInstanceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionIdInstancesAccessReviewHistoryInstanceIdMicrosoftGraphGenerateDownloadUri:
    t.procedure
      .input(
        v.object({
          'accessReviewHistoryDefinition-id': v.string(),
          'accessReviewHistoryInstance-id': v.string(),
        }),
      )
      .output(v.union([MicrosoftGraphAccessReviewHistoryInstanceSchema, v.nullable(v.object({}))]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAppConsent: t.procedure
    .input(
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(v.picklist(['id', 'appConsentRequests'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'appConsentRequests'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphAppConsentApprovalRouteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceAppConsent: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIdentityGovernanceAppConsent: t.procedure
    .input(MicrosoftGraphAppConsentApprovalRouteSchema)
    .output(MicrosoftGraphAppConsentApprovalRouteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAppConsentAppConsentRequests: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'appDisplayName',
                'appDisplayName desc',
                'appId',
                'appId desc',
                'pendingScopes',
                'pendingScopes desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist(['id', 'appDisplayName', 'appId', 'pendingScopes', 'userConsentRequests']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'userConsentRequests'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphAppConsentRequestCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceAppConsentAppConsentRequests: t.procedure
    .input(MicrosoftGraphAppConsentRequestSchema)
    .output(MicrosoftGraphAppConsentRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAppConsentAppConsentRequestsCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAppConsentAppConsentRequestsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        v.object({
          on: MicrosoftGraphConsentRequestFilterByCurrentUserOptionsSchema,
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'appDisplayName',
                  'appId',
                  'pendingScopes',
                  'userConsentRequests',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'id desc',
                  'appDisplayName',
                  'appDisplayName desc',
                  'appId',
                  'appId desc',
                  'pendingScopes',
                  'pendingScopes desc',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(
        v.intersect([
          BaseCollectionPaginationCountResponseSchema,
          v.partial(
            v.object({
              value: v.array(
                v.union([MicrosoftGraphAppConsentRequestSchema, v.nullable(v.object({}))]),
              ),
            }),
          ),
        ]),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestId: t.procedure
    .input(
      v.object({
        'appConsentRequest-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist(['id', 'appDisplayName', 'appId', 'pendingScopes', 'userConsentRequests']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'userConsentRequests'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphAppConsentRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestId: t.procedure
    .input(v.object({ 'appConsentRequest-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestId: t.procedure
    .input(
      v.object({ 'appConsentRequest-id': v.string(), body: MicrosoftGraphAppConsentRequestSchema }),
    )
    .output(MicrosoftGraphAppConsentRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequests:
    t.procedure
      .input(
        v.object({
          'appConsentRequest-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'approval'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphUserConsentRequestCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequests:
    t.procedure
      .input(
        v.object({
          'appConsentRequest-id': v.string(),
          body: MicrosoftGraphUserConsentRequestSchema,
        }),
      )
      .output(MicrosoftGraphUserConsentRequestSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsCount:
    t.procedure
      .input(
        v.object({
          'appConsentRequest-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        v.object({
          'appConsentRequest-id': v.string(),
          on: MicrosoftGraphConsentRequestFilterByCurrentUserOptionsSchema,
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(
        v.intersect([
          BaseCollectionPaginationCountResponseSchema,
          v.partial(
            v.object({
              value: v.array(
                v.union([MicrosoftGraphUserConsentRequestSchema, v.nullable(v.object({}))]),
              ),
            }),
          ),
        ]),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestId:
    t.procedure
      .input(
        v.object({
          'appConsentRequest-id': v.string(),
          'userConsentRequest-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'approval'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphUserConsentRequestSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestId:
    t.procedure
      .input(v.object({ 'appConsentRequest-id': v.string(), 'userConsentRequest-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestId:
    t.procedure
      .input(
        v.object({
          'appConsentRequest-id': v.string(),
          'userConsentRequest-id': v.string(),
          body: MicrosoftGraphUserConsentRequestSchema,
        }),
      )
      .output(MicrosoftGraphUserConsentRequestSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApproval:
    t.procedure
      .input(
        v.object({
          'appConsentRequest-id': v.string(),
          'userConsentRequest-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'stages'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'stages'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphApprovalSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApproval:
    t.procedure
      .input(v.object({ 'appConsentRequest-id': v.string(), 'userConsentRequest-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApproval:
    t.procedure
      .input(
        v.object({
          'appConsentRequest-id': v.string(),
          'userConsentRequest-id': v.string(),
          body: MicrosoftGraphApprovalSchema,
        }),
      )
      .output(MicrosoftGraphApprovalSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApprovalStages:
    t.procedure
      .input(
        v.object({
          'appConsentRequest-id': v.string(),
          'userConsentRequest-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'assignedToMe',
                  'displayName',
                  'justification',
                  'reviewedBy',
                  'reviewedDateTime',
                  'reviewResult',
                  'status',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphApprovalStageCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApprovalStages:
    t.procedure
      .input(
        v.object({
          'appConsentRequest-id': v.string(),
          'userConsentRequest-id': v.string(),
          body: MicrosoftGraphApprovalStageSchema,
        }),
      )
      .output(MicrosoftGraphApprovalStageSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApprovalStagesCount:
    t.procedure
      .input(
        v.object({
          'appConsentRequest-id': v.string(),
          'userConsentRequest-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApprovalStagesApprovalStageId:
    t.procedure
      .input(
        v.object({
          'appConsentRequest-id': v.string(),
          'userConsentRequest-id': v.string(),
          'approvalStage-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'assignedToMe',
                  'displayName',
                  'justification',
                  'reviewedBy',
                  'reviewedDateTime',
                  'reviewResult',
                  'status',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphApprovalStageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApprovalStagesApprovalStageId:
    t.procedure
      .input(
        v.object({
          'appConsentRequest-id': v.string(),
          'userConsentRequest-id': v.string(),
          'approvalStage-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApprovalStagesApprovalStageId:
    t.procedure
      .input(
        v.object({
          'appConsentRequest-id': v.string(),
          'userConsentRequest-id': v.string(),
          'approvalStage-id': v.string(),
          body: MicrosoftGraphApprovalStageSchema,
        }),
      )
      .output(MicrosoftGraphApprovalStageSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagement: t.procedure
    .input(
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphEntitlementManagementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceEntitlementManagement: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIdentityGovernanceEntitlementManagement: t.procedure
    .input(MicrosoftGraphEntitlementManagementSchema)
    .output(MicrosoftGraphEntitlementManagementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovals: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(v.picklist(['id', 'id desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(v.picklist(['id', 'stages'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'stages'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphApprovalCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovals: t.procedure
    .input(MicrosoftGraphApprovalSchema)
    .output(MicrosoftGraphApprovalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        v.object({
          on: MicrosoftGraphApprovalFilterByCurrentUserOptionsSchema,
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'stages'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $orderby: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'id desc'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(
        v.intersect([
          BaseCollectionPaginationCountResponseSchema,
          v.partial(
            v.object({
              value: v.array(v.union([MicrosoftGraphApprovalSchema, v.nullable(v.object({}))])),
            }),
          ),
        ]),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalId: t.procedure
    .input(
      v.object({
        'approval-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'stages'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'stages'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphApprovalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalId:
    t.procedure.input(v.object({ 'approval-id': v.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalId:
    t.procedure
      .input(v.object({ 'approval-id': v.string(), body: MicrosoftGraphApprovalSchema }))
      .output(MicrosoftGraphApprovalSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalIdStages:
    t.procedure
      .input(
        v.object({
          'approval-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'assignedToMe',
                  'displayName',
                  'justification',
                  'reviewedBy',
                  'reviewedDateTime',
                  'reviewResult',
                  'status',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphApprovalStageCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalIdStages:
    t.procedure
      .input(v.object({ 'approval-id': v.string(), body: MicrosoftGraphApprovalStageSchema }))
      .output(MicrosoftGraphApprovalStageSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalIdStagesCount:
    t.procedure
      .input(
        v.object({
          'approval-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalIdStagesApprovalStageId:
    t.procedure
      .input(
        v.object({
          'approval-id': v.string(),
          'approvalStage-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'assignedToMe',
                  'displayName',
                  'justification',
                  'reviewedBy',
                  'reviewedDateTime',
                  'reviewResult',
                  'status',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphApprovalStageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalIdStagesApprovalStageId:
    t.procedure
      .input(v.object({ 'approval-id': v.string(), 'approvalStage-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalIdStagesApprovalStageId:
    t.procedure
      .input(
        v.object({
          'approval-id': v.string(),
          'approvalStage-id': v.string(),
          body: MicrosoftGraphApprovalStageSchema,
        }),
      )
      .output(MicrosoftGraphApprovalStageSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackages: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(
              v.picklist([
                '*',
                'accessPackagesIncompatibleWith',
                'assignmentPolicies',
                'catalog',
                'incompatibleAccessPackages',
                'incompatibleGroups',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphAccessPackageCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceEntitlementManagementAccessPackages: t.procedure
    .input(MicrosoftGraphAccessPackageSchema)
    .output(MicrosoftGraphAccessPackageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAccessPackagesCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAccessPackagesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        v.object({
          on: MicrosoftGraphAccessPackageFilterByCurrentUserOptionsSchema,
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(
        v.intersect([
          BaseCollectionPaginationCountResponseSchema,
          v.partial(
            v.object({
              value: v.array(
                v.union([MicrosoftGraphAccessPackageSchema, v.nullable(v.object({}))]),
              ),
            }),
          ),
        ]),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageId: t.procedure
    .input(
      v.object({
        'accessPackage-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                '*',
                'accessPackagesIncompatibleWith',
                'assignmentPolicies',
                'catalog',
                'incompatibleAccessPackages',
                'incompatibleGroups',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphAccessPackageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageId: t.procedure
    .input(v.object({ 'accessPackage-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageId: t.procedure
    .input(v.object({ 'accessPackage-id': v.string(), body: MicrosoftGraphAccessPackageSchema }))
    .output(MicrosoftGraphAccessPackageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAccessPackagesIncompatibleWith:
    t.procedure
      .input(
        v.object({
          'accessPackage-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  '*',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessPackageCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAccessPackagesIncompatibleWithCount:
    t.procedure
      .input(
        v.object({
          'accessPackage-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAccessPackagesIncompatibleWithAccessPackageId1:
    t.procedure
      .input(
        v.object({
          'accessPackage-id': v.string(),
          'accessPackage-id1': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  '*',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessPackageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPolicies:
    t.procedure
      .input(
        v.object({
          'accessPackage-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'accessPackage', 'catalog', 'questions'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessPackageAssignmentPolicyCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPolicies:
    t.procedure
      .input(
        v.object({
          'accessPackage-id': v.string(),
          body: MicrosoftGraphAccessPackageAssignmentPolicySchema,
        }),
      )
      .output(MicrosoftGraphAccessPackageAssignmentPolicySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesCount:
    t.procedure
      .input(
        v.object({
          'accessPackage-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyId:
    t.procedure
      .input(
        v.object({
          'accessPackage-id': v.string(),
          'accessPackageAssignmentPolicy-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'accessPackage', 'catalog', 'questions'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessPackageAssignmentPolicySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyId:
    t.procedure
      .input(
        v.object({
          'accessPackage-id': v.string(),
          'accessPackageAssignmentPolicy-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyId:
    t.procedure
      .input(
        v.object({
          'accessPackage-id': v.string(),
          'accessPackageAssignmentPolicy-id': v.string(),
          body: MicrosoftGraphAccessPackageAssignmentPolicySchema,
        }),
      )
      .output(MicrosoftGraphAccessPackageAssignmentPolicySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdAccessPackage:
    t.procedure
      .input(
        v.object({
          'accessPackage-id': v.string(),
          'accessPackageAssignmentPolicy-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  '*',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessPackageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdCatalog:
    t.procedure
      .input(
        v.object({
          'accessPackage-id': v.string(),
          'accessPackageAssignmentPolicy-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'accessPackages'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessPackageCatalogSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestions:
    t.procedure
      .input(
        v.object({
          'accessPackage-id': v.string(),
          'accessPackageAssignmentPolicy-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'isAnswerEditable',
                  'isRequired',
                  'localizations',
                  'sequence',
                  'text',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessPackageQuestionCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestions:
    t.procedure
      .input(
        v.object({
          'accessPackage-id': v.string(),
          'accessPackageAssignmentPolicy-id': v.string(),
          body: MicrosoftGraphAccessPackageQuestionSchema,
        }),
      )
      .output(MicrosoftGraphAccessPackageQuestionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsCount:
    t.procedure
      .input(
        v.object({
          'accessPackage-id': v.string(),
          'accessPackageAssignmentPolicy-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId:
    t.procedure
      .input(
        v.object({
          'accessPackage-id': v.string(),
          'accessPackageAssignmentPolicy-id': v.string(),
          'accessPackageQuestion-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'isAnswerEditable',
                  'isRequired',
                  'localizations',
                  'sequence',
                  'text',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessPackageQuestionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId:
    t.procedure
      .input(
        v.object({
          'accessPackage-id': v.string(),
          'accessPackageAssignmentPolicy-id': v.string(),
          'accessPackageQuestion-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId:
    t.procedure
      .input(
        v.object({
          'accessPackage-id': v.string(),
          'accessPackageAssignmentPolicy-id': v.string(),
          'accessPackageQuestion-id': v.string(),
          body: MicrosoftGraphAccessPackageQuestionSchema,
        }),
      )
      .output(MicrosoftGraphAccessPackageQuestionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdCatalog: t.procedure
    .input(
      v.object({
        'accessPackage-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'accessPackages'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphAccessPackageCatalogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleAccessPackages:
    t.procedure
      .input(
        v.object({
          'accessPackage-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  '*',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessPackageCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleAccessPackagesCount:
    t.procedure
      .input(
        v.object({
          'accessPackage-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleAccessPackagesRef:
    t.procedure
      .input(
        v.object({
          'accessPackage-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(StringCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleAccessPackagesRef:
    t.procedure
      .input(v.object({ 'accessPackage-id': v.string(), '@odata.id': v.optional(v.string()) }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleAccessPackagesAccessPackageId1Ref:
    t.procedure
      .input(
        v.object({
          'accessPackage-id': v.string(),
          'accessPackage-id1': v.string(),
          '@id': v.optional(v.string()),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleGroups:
    t.procedure
      .input(
        v.object({
          'accessPackage-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphGroupCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleGroupsCount:
    t.procedure
      .input(
        v.object({
          'accessPackage-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleGroupsRef:
    t.procedure
      .input(
        v.object({
          'accessPackage-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(StringCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleGroupsRef:
    t.procedure
      .input(v.object({ 'accessPackage-id': v.string(), '@odata.id': v.optional(v.string()) }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleGroupsGroupIdRef:
    t.procedure
      .input(
        v.object({
          'accessPackage-id': v.string(),
          'group-id': v.string(),
          '@id': v.optional(v.string()),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdMicrosoftGraphGetApplicablePolicyRequirements:
    t.procedure
      .input(v.object({ 'accessPackage-id': v.string() }))
      .output(
        v.intersect([
          BaseCollectionPaginationCountResponseSchema,
          v.partial(
            v.object({
              value: v.array(
                v.union([
                  MicrosoftGraphAccessPackageAssignmentRequestRequirementsSchema,
                  v.nullable(v.object({})),
                ]),
              ),
            }),
          ),
        ]),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentPolicies: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'accessPackage', 'catalog', 'questions'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphAccessPackageAssignmentPolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceEntitlementManagementAssignmentPolicies: t.procedure
    .input(MicrosoftGraphAccessPackageAssignmentPolicySchema)
    .output(MicrosoftGraphAccessPackageAssignmentPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAssignmentPoliciesCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyId:
    t.procedure
      .input(
        v.object({
          'accessPackageAssignmentPolicy-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'accessPackage', 'catalog', 'questions'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessPackageAssignmentPolicySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyId:
    t.procedure
      .input(
        v.object({
          'accessPackageAssignmentPolicy-id': v.string(),
          body: MicrosoftGraphAccessPackageAssignmentPolicySchema,
        }),
      )
      .output(MicrosoftGraphAccessPackageAssignmentPolicySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyId:
    t.procedure.input(v.object({ 'accessPackageAssignmentPolicy-id': v.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyIdAccessPackage:
    t.procedure
      .input(
        v.object({
          'accessPackageAssignmentPolicy-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  '*',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessPackageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyIdCatalog:
    t.procedure
      .input(
        v.object({
          'accessPackageAssignmentPolicy-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'accessPackages'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessPackageCatalogSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestions:
    t.procedure
      .input(
        v.object({
          'accessPackageAssignmentPolicy-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'isAnswerEditable',
                  'isRequired',
                  'localizations',
                  'sequence',
                  'text',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessPackageQuestionCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestions:
    t.procedure
      .input(
        v.object({
          'accessPackageAssignmentPolicy-id': v.string(),
          body: MicrosoftGraphAccessPackageQuestionSchema,
        }),
      )
      .output(MicrosoftGraphAccessPackageQuestionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsCount:
    t.procedure
      .input(
        v.object({
          'accessPackageAssignmentPolicy-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId:
    t.procedure
      .input(
        v.object({
          'accessPackageAssignmentPolicy-id': v.string(),
          'accessPackageQuestion-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'isAnswerEditable',
                  'isRequired',
                  'localizations',
                  'sequence',
                  'text',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessPackageQuestionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId:
    t.procedure
      .input(
        v.object({
          'accessPackageAssignmentPolicy-id': v.string(),
          'accessPackageQuestion-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId:
    t.procedure
      .input(
        v.object({
          'accessPackageAssignmentPolicy-id': v.string(),
          'accessPackageQuestion-id': v.string(),
          body: MicrosoftGraphAccessPackageQuestionSchema,
        }),
      )
      .output(MicrosoftGraphAccessPackageQuestionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentRequests: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'accessPackage', 'assignment', 'requestor'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphAccessPackageAssignmentRequestCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceEntitlementManagementAssignmentRequests: t.procedure
    .input(MicrosoftGraphAccessPackageAssignmentRequestSchema)
    .output(MicrosoftGraphAccessPackageAssignmentRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAssignmentRequestsCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAssignmentRequestsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        v.object({
          on: MicrosoftGraphAccessPackageAssignmentRequestFilterByCurrentUserOptionsSchema,
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(
        v.intersect([
          BaseCollectionPaginationCountResponseSchema,
          v.partial(
            v.object({
              value: v.array(
                v.union([
                  MicrosoftGraphAccessPackageAssignmentRequestSchema,
                  v.nullable(v.object({})),
                ]),
              ),
            }),
          ),
        ]),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentRequestsAccessPackageAssignmentRequestId:
    t.procedure
      .input(
        v.object({
          'accessPackageAssignmentRequest-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'accessPackage', 'assignment', 'requestor'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessPackageAssignmentRequestSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementAssignmentRequestsAccessPackageAssignmentRequestId:
    t.procedure
      .input(v.object({ 'accessPackageAssignmentRequest-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceEntitlementManagementAssignmentRequestsAccessPackageAssignmentRequestId:
    t.procedure
      .input(
        v.object({
          'accessPackageAssignmentRequest-id': v.string(),
          body: MicrosoftGraphAccessPackageAssignmentRequestSchema,
        }),
      )
      .output(MicrosoftGraphAccessPackageAssignmentRequestSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentRequestsAccessPackageAssignmentRequestIdAccessPackage:
    t.procedure
      .input(
        v.object({
          'accessPackageAssignmentRequest-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  '*',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessPackageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentRequestsAccessPackageAssignmentRequestIdAssignment:
    t.procedure
      .input(
        v.object({
          'accessPackageAssignmentRequest-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'expiredDateTime',
                  'schedule',
                  'state',
                  'status',
                  'accessPackage',
                  'assignmentPolicy',
                  'target',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'accessPackage', 'assignmentPolicy', 'target'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessPackageAssignmentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementAssignmentRequestsAccessPackageAssignmentRequestIdMicrosoftGraphCancel:
    t.procedure
      .input(v.object({ 'accessPackageAssignmentRequest-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementAssignmentRequestsAccessPackageAssignmentRequestIdMicrosoftGraphReprocess:
    t.procedure
      .input(v.object({ 'accessPackageAssignmentRequest-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentRequestsAccessPackageAssignmentRequestIdRequestor:
    t.procedure
      .input(
        v.object({
          'accessPackageAssignmentRequest-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'displayName',
                  'email',
                  'objectId',
                  'onPremisesSecurityIdentifier',
                  'principalName',
                  'subjectType',
                  'connectedOrganization',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'connectedOrganization'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessPackageSubjectSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignments: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'expiredDateTime',
                'schedule',
                'state',
                'status',
                'accessPackage',
                'assignmentPolicy',
                'target',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'accessPackage', 'assignmentPolicy', 'target'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphAccessPackageAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceEntitlementManagementAssignments: t.procedure
    .input(MicrosoftGraphAccessPackageAssignmentSchema)
    .output(MicrosoftGraphAccessPackageAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAssignmentsCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAssignmentsMicrosoftGraphAdditionalAccess: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'expiredDateTime',
                'schedule',
                'state',
                'status',
                'accessPackage',
                'assignmentPolicy',
                'target',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(
      v.intersect([
        BaseCollectionPaginationCountResponseSchema,
        v.partial(
          v.object({
            value: v.array(
              v.union([MicrosoftGraphAccessPackageAssignmentSchema, v.nullable(v.object({}))]),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAssignmentsMicrosoftGraphAdditionalAccessAccessPackageIdAccessPackageIdIncompatibleAccessPackageIdIncompatibleAccessPackageId:
    t.procedure
      .input(
        v.object({
          accessPackageId: v.nullable(v.string()),
          incompatibleAccessPackageId: v.nullable(v.string()),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'expiredDateTime',
                  'schedule',
                  'state',
                  'status',
                  'accessPackage',
                  'assignmentPolicy',
                  'target',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(
        v.intersect([
          BaseCollectionPaginationCountResponseSchema,
          v.partial(
            v.object({
              value: v.array(
                v.union([MicrosoftGraphAccessPackageAssignmentSchema, v.nullable(v.object({}))]),
              ),
            }),
          ),
        ]),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        v.object({
          on: MicrosoftGraphAccessPackageAssignmentFilterByCurrentUserOptionsSchema,
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'expiredDateTime',
                  'schedule',
                  'state',
                  'status',
                  'accessPackage',
                  'assignmentPolicy',
                  'target',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(
        v.intersect([
          BaseCollectionPaginationCountResponseSchema,
          v.partial(
            v.object({
              value: v.array(
                v.union([MicrosoftGraphAccessPackageAssignmentSchema, v.nullable(v.object({}))]),
              ),
            }),
          ),
        ]),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentsAccessPackageAssignmentId: t.procedure
    .input(
      v.object({
        'accessPackageAssignment-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'expiredDateTime',
                'schedule',
                'state',
                'status',
                'accessPackage',
                'assignmentPolicy',
                'target',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'accessPackage', 'assignmentPolicy', 'target'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphAccessPackageAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceEntitlementManagementAssignmentsAccessPackageAssignmentId: t.procedure
    .input(v.object({ 'accessPackageAssignment-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceEntitlementManagementAssignmentsAccessPackageAssignmentId: t.procedure
    .input(
      v.object({
        'accessPackageAssignment-id': v.string(),
        body: MicrosoftGraphAccessPackageAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphAccessPackageAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAssignmentsAccessPackageAssignmentIdAccessPackage:
    t.procedure
      .input(
        v.object({
          'accessPackageAssignment-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  '*',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessPackageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentsAccessPackageAssignmentIdAssignmentPolicy:
    t.procedure
      .input(
        v.object({
          'accessPackageAssignment-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'accessPackage', 'catalog', 'questions'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessPackageAssignmentPolicySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementAssignmentsAccessPackageAssignmentIdMicrosoftGraphReprocess:
    t.procedure.input(v.object({ 'accessPackageAssignment-id': v.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAssignmentsAccessPackageAssignmentIdTarget: t.procedure
    .input(
      v.object({
        'accessPackageAssignment-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'displayName',
                'email',
                'objectId',
                'onPremisesSecurityIdentifier',
                'principalName',
                'subjectType',
                'connectedOrganization',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'connectedOrganization'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphAccessPackageSubjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementCatalogs: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'accessPackages'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphAccessPackageCatalogCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceEntitlementManagementCatalogs: t.procedure
    .input(MicrosoftGraphAccessPackageCatalogSchema)
    .output(MicrosoftGraphAccessPackageCatalogSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementCatalogsCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogId: t.procedure
    .input(
      v.object({
        'accessPackageCatalog-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'accessPackages'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphAccessPackageCatalogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogId: t.procedure
    .input(v.object({ 'accessPackageCatalog-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogId: t.procedure
    .input(
      v.object({
        'accessPackageCatalog-id': v.string(),
        body: MicrosoftGraphAccessPackageCatalogSchema,
      }),
    )
    .output(MicrosoftGraphAccessPackageCatalogSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackages:
    t.procedure
      .input(
        v.object({
          'accessPackageCatalog-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  '*',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessPackageCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackages:
    t.procedure
      .input(
        v.object({
          'accessPackageCatalog-id': v.string(),
          body: MicrosoftGraphAccessPackageSchema,
        }),
      )
      .output(MicrosoftGraphAccessPackageSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesCount:
    t.procedure
      .input(
        v.object({
          'accessPackageCatalog-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        v.object({
          'accessPackageCatalog-id': v.string(),
          on: MicrosoftGraphAccessPackageFilterByCurrentUserOptionsSchema,
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(
        v.intersect([
          BaseCollectionPaginationCountResponseSchema,
          v.partial(
            v.object({
              value: v.array(
                v.union([MicrosoftGraphAccessPackageSchema, v.nullable(v.object({}))]),
              ),
            }),
          ),
        ]),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageId:
    t.procedure
      .input(
        v.object({
          'accessPackageCatalog-id': v.string(),
          'accessPackage-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  '*',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessPackageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageId:
    t.procedure
      .input(v.object({ 'accessPackageCatalog-id': v.string(), 'accessPackage-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageId:
    t.procedure
      .input(
        v.object({
          'accessPackageCatalog-id': v.string(),
          'accessPackage-id': v.string(),
          body: MicrosoftGraphAccessPackageSchema,
        }),
      )
      .output(MicrosoftGraphAccessPackageSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAccessPackagesIncompatibleWith:
    t.procedure
      .input(
        v.object({
          'accessPackageCatalog-id': v.string(),
          'accessPackage-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  '*',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessPackageCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAccessPackagesIncompatibleWithCount:
    t.procedure
      .input(
        v.object({
          'accessPackageCatalog-id': v.string(),
          'accessPackage-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAccessPackagesIncompatibleWithAccessPackageId1:
    t.procedure
      .input(
        v.object({
          'accessPackageCatalog-id': v.string(),
          'accessPackage-id': v.string(),
          'accessPackage-id1': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  '*',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessPackageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPolicies:
    t.procedure
      .input(
        v.object({
          'accessPackageCatalog-id': v.string(),
          'accessPackage-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'accessPackage', 'catalog', 'questions'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessPackageAssignmentPolicyCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPolicies:
    t.procedure
      .input(
        v.object({
          'accessPackageCatalog-id': v.string(),
          'accessPackage-id': v.string(),
          body: MicrosoftGraphAccessPackageAssignmentPolicySchema,
        }),
      )
      .output(MicrosoftGraphAccessPackageAssignmentPolicySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesCount:
    t.procedure
      .input(
        v.object({
          'accessPackageCatalog-id': v.string(),
          'accessPackage-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyId:
    t.procedure
      .input(
        v.object({
          'accessPackageCatalog-id': v.string(),
          'accessPackage-id': v.string(),
          'accessPackageAssignmentPolicy-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'accessPackage', 'catalog', 'questions'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessPackageAssignmentPolicySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyId:
    t.procedure
      .input(
        v.object({
          'accessPackageCatalog-id': v.string(),
          'accessPackage-id': v.string(),
          'accessPackageAssignmentPolicy-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyId:
    t.procedure
      .input(
        v.object({
          'accessPackageCatalog-id': v.string(),
          'accessPackage-id': v.string(),
          'accessPackageAssignmentPolicy-id': v.string(),
          body: MicrosoftGraphAccessPackageAssignmentPolicySchema,
        }),
      )
      .output(MicrosoftGraphAccessPackageAssignmentPolicySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdAccessPackage:
    t.procedure
      .input(
        v.object({
          'accessPackageCatalog-id': v.string(),
          'accessPackage-id': v.string(),
          'accessPackageAssignmentPolicy-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  '*',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessPackageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdCatalog:
    t.procedure
      .input(
        v.object({
          'accessPackageCatalog-id': v.string(),
          'accessPackage-id': v.string(),
          'accessPackageAssignmentPolicy-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'accessPackages'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessPackageCatalogSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestions:
    t.procedure
      .input(
        v.object({
          'accessPackageCatalog-id': v.string(),
          'accessPackage-id': v.string(),
          'accessPackageAssignmentPolicy-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'isAnswerEditable',
                  'isRequired',
                  'localizations',
                  'sequence',
                  'text',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessPackageQuestionCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestions:
    t.procedure
      .input(
        v.object({
          'accessPackageCatalog-id': v.string(),
          'accessPackage-id': v.string(),
          'accessPackageAssignmentPolicy-id': v.string(),
          body: MicrosoftGraphAccessPackageQuestionSchema,
        }),
      )
      .output(MicrosoftGraphAccessPackageQuestionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsCount:
    t.procedure
      .input(
        v.object({
          'accessPackageCatalog-id': v.string(),
          'accessPackage-id': v.string(),
          'accessPackageAssignmentPolicy-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId:
    t.procedure
      .input(
        v.object({
          'accessPackageCatalog-id': v.string(),
          'accessPackage-id': v.string(),
          'accessPackageAssignmentPolicy-id': v.string(),
          'accessPackageQuestion-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'isAnswerEditable',
                  'isRequired',
                  'localizations',
                  'sequence',
                  'text',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessPackageQuestionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId:
    t.procedure
      .input(
        v.object({
          'accessPackageCatalog-id': v.string(),
          'accessPackage-id': v.string(),
          'accessPackageAssignmentPolicy-id': v.string(),
          'accessPackageQuestion-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId:
    t.procedure
      .input(
        v.object({
          'accessPackageCatalog-id': v.string(),
          'accessPackage-id': v.string(),
          'accessPackageAssignmentPolicy-id': v.string(),
          'accessPackageQuestion-id': v.string(),
          body: MicrosoftGraphAccessPackageQuestionSchema,
        }),
      )
      .output(MicrosoftGraphAccessPackageQuestionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdCatalog:
    t.procedure
      .input(
        v.object({
          'accessPackageCatalog-id': v.string(),
          'accessPackage-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'accessPackages'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessPackageCatalogSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleAccessPackages:
    t.procedure
      .input(
        v.object({
          'accessPackageCatalog-id': v.string(),
          'accessPackage-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  '*',
                  'accessPackagesIncompatibleWith',
                  'assignmentPolicies',
                  'catalog',
                  'incompatibleAccessPackages',
                  'incompatibleGroups',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAccessPackageCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleAccessPackagesCount:
    t.procedure
      .input(
        v.object({
          'accessPackageCatalog-id': v.string(),
          'accessPackage-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleAccessPackagesRef:
    t.procedure
      .input(
        v.object({
          'accessPackageCatalog-id': v.string(),
          'accessPackage-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(StringCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleAccessPackagesRef:
    t.procedure
      .input(
        v.object({
          'accessPackageCatalog-id': v.string(),
          'accessPackage-id': v.string(),
          '@odata.id': v.optional(v.string()),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleAccessPackagesAccessPackageId1Ref:
    t.procedure
      .input(
        v.object({
          'accessPackageCatalog-id': v.string(),
          'accessPackage-id': v.string(),
          'accessPackage-id1': v.string(),
          '@id': v.optional(v.string()),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleGroups:
    t.procedure
      .input(
        v.object({
          'accessPackageCatalog-id': v.string(),
          'accessPackage-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphGroupCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleGroupsCount:
    t.procedure
      .input(
        v.object({
          'accessPackageCatalog-id': v.string(),
          'accessPackage-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleGroupsRef:
    t.procedure
      .input(
        v.object({
          'accessPackageCatalog-id': v.string(),
          'accessPackage-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(StringCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleGroupsRef:
    t.procedure
      .input(
        v.object({
          'accessPackageCatalog-id': v.string(),
          'accessPackage-id': v.string(),
          '@odata.id': v.optional(v.string()),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleGroupsGroupIdRef:
    t.procedure
      .input(
        v.object({
          'accessPackageCatalog-id': v.string(),
          'accessPackage-id': v.string(),
          'group-id': v.string(),
          '@id': v.optional(v.string()),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdMicrosoftGraphGetApplicablePolicyRequirements:
    t.procedure
      .input(v.object({ 'accessPackageCatalog-id': v.string(), 'accessPackage-id': v.string() }))
      .output(
        v.intersect([
          BaseCollectionPaginationCountResponseSchema,
          v.partial(
            v.object({
              value: v.array(
                v.union([
                  MicrosoftGraphAccessPackageAssignmentRequestRequirementsSchema,
                  v.nullable(v.object({})),
                ]),
              ),
            }),
          ),
        ]),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementConnectedOrganizations: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'externalSponsors', 'internalSponsors'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphConnectedOrganizationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceEntitlementManagementConnectedOrganizations: t.procedure
    .input(MicrosoftGraphConnectedOrganizationSchema)
    .output(MicrosoftGraphConnectedOrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementConnectedOrganizationsCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationId:
    t.procedure
      .input(
        v.object({
          'connectedOrganization-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'externalSponsors', 'internalSponsors'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphConnectedOrganizationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationId:
    t.procedure.input(v.object({ 'connectedOrganization-id': v.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationId:
    t.procedure
      .input(
        v.object({
          'connectedOrganization-id': v.string(),
          body: MicrosoftGraphConnectedOrganizationSchema,
        }),
      )
      .output(MicrosoftGraphConnectedOrganizationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsors:
    t.procedure
      .input(
        v.object({
          'connectedOrganization-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'deletedDateTime'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphDirectoryObjectCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsors:
    t.procedure
      .input(
        v.object({
          'connectedOrganization-id': v.string(),
          body: MicrosoftGraphDirectoryObjectSchema,
        }),
      )
      .output(MicrosoftGraphDirectoryObjectSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsorsCount:
    t.procedure
      .input(
        v.object({
          'connectedOrganization-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsorsRef:
    t.procedure
      .input(
        v.object({
          'connectedOrganization-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(StringCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsorsRef:
    t.procedure
      .input(
        v.object({ 'connectedOrganization-id': v.string(), '@odata.id': v.optional(v.string()) }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsorsMicrosoftGraphGetAvailableExtensionProperties:
    t.procedure
      .input(
        v.object({
          'connectedOrganization-id': v.string(),
          isSyncedFromOnPremises: v.optional(v.nullable(v.boolean()), false),
        }),
      )
      .output(
        v.intersect([
          BaseCollectionPaginationCountResponseSchema,
          v.partial(v.object({ value: v.array(MicrosoftGraphExtensionPropertySchema) })),
        ]),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsorsMicrosoftGraphGetByIds:
    t.procedure
      .input(
        v.object({
          'connectedOrganization-id': v.string(),
          ids: v.optional(v.array(v.string())),
          types: v.optional(v.array(v.nullable(v.string()))),
        }),
      )
      .output(
        v.intersect([
          BaseCollectionPaginationCountResponseSchema,
          v.partial(v.object({ value: v.array(MicrosoftGraphDirectoryObjectSchema) })),
        ]),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsorsMicrosoftGraphValidateProperties:
    t.procedure
      .input(
        v.object({
          'connectedOrganization-id': v.string(),
          displayName: v.optional(v.nullable(v.string())),
          entityType: v.optional(v.nullable(v.string())),
          mailNickname: v.optional(v.nullable(v.string())),
          onBehalfOfUserId: v.optional(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
                v.regex(
                  /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
                ),
              ),
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsorsDirectoryObjectIdRef:
    t.procedure
      .input(
        v.object({
          'connectedOrganization-id': v.string(),
          'directoryObject-id': v.string(),
          '@id': v.optional(v.string()),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsors:
    t.procedure
      .input(
        v.object({
          'connectedOrganization-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'deletedDateTime'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphDirectoryObjectCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsors:
    t.procedure
      .input(
        v.object({
          'connectedOrganization-id': v.string(),
          body: MicrosoftGraphDirectoryObjectSchema,
        }),
      )
      .output(MicrosoftGraphDirectoryObjectSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsorsCount:
    t.procedure
      .input(
        v.object({
          'connectedOrganization-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsorsRef:
    t.procedure
      .input(
        v.object({
          'connectedOrganization-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(StringCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsorsRef:
    t.procedure
      .input(
        v.object({ 'connectedOrganization-id': v.string(), '@odata.id': v.optional(v.string()) }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsorsMicrosoftGraphGetAvailableExtensionProperties:
    t.procedure
      .input(
        v.object({
          'connectedOrganization-id': v.string(),
          isSyncedFromOnPremises: v.optional(v.nullable(v.boolean()), false),
        }),
      )
      .output(
        v.intersect([
          BaseCollectionPaginationCountResponseSchema,
          v.partial(v.object({ value: v.array(MicrosoftGraphExtensionPropertySchema) })),
        ]),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsorsMicrosoftGraphGetByIds:
    t.procedure
      .input(
        v.object({
          'connectedOrganization-id': v.string(),
          ids: v.optional(v.array(v.string())),
          types: v.optional(v.array(v.nullable(v.string()))),
        }),
      )
      .output(
        v.intersect([
          BaseCollectionPaginationCountResponseSchema,
          v.partial(v.object({ value: v.array(MicrosoftGraphDirectoryObjectSchema) })),
        ]),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsorsMicrosoftGraphValidateProperties:
    t.procedure
      .input(
        v.object({
          'connectedOrganization-id': v.string(),
          displayName: v.optional(v.nullable(v.string())),
          entityType: v.optional(v.nullable(v.string())),
          mailNickname: v.optional(v.nullable(v.string())),
          onBehalfOfUserId: v.optional(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
                v.regex(
                  /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
                ),
              ),
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsorsDirectoryObjectIdRef:
    t.procedure
      .input(
        v.object({
          'connectedOrganization-id': v.string(),
          'directoryObject-id': v.string(),
          '@id': v.optional(v.string()),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementSettings: t.procedure
    .input(
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'durationUntilExternalUserDeletedAfterBlocked',
                'externalUserLifecycleAction',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphEntitlementManagementSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceEntitlementManagementSettings: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIdentityGovernanceEntitlementManagementSettings: t.procedure
    .input(MicrosoftGraphEntitlementManagementSettingsSchema)
    .output(MicrosoftGraphEntitlementManagementSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUse: t.procedure
    .input(
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(v.picklist(['id', 'agreementAcceptances', 'agreements'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'agreementAcceptances', 'agreements'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphTermsOfUseContainerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceTermsOfUse: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIdentityGovernanceTermsOfUse: t.procedure
    .input(MicrosoftGraphTermsOfUseContainerSchema)
    .output(MicrosoftGraphTermsOfUseContainerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementAcceptances: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphAgreementAcceptanceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceTermsOfUseAgreementAcceptances: t.procedure
    .input(MicrosoftGraphAgreementAcceptanceSchema)
    .output(MicrosoftGraphAgreementAcceptanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementAcceptancesCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementAcceptancesAgreementAcceptanceId: t.procedure
    .input(
      v.object({
        'agreementAcceptance-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphAgreementAcceptanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceTermsOfUseAgreementAcceptancesAgreementAcceptanceId: t.procedure
    .input(v.object({ 'agreementAcceptance-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceTermsOfUseAgreementAcceptancesAgreementAcceptanceId: t.procedure
    .input(
      v.object({
        'agreementAcceptance-id': v.string(),
        body: MicrosoftGraphAgreementAcceptanceSchema,
      }),
    )
    .output(MicrosoftGraphAgreementAcceptanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreements: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'acceptances', 'file', 'files'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphAgreementCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceTermsOfUseAgreements: t.procedure
    .input(MicrosoftGraphAgreementSchema)
    .output(MicrosoftGraphAgreementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementsCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementId: t.procedure
    .input(
      v.object({
        'agreement-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'acceptances', 'file', 'files'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphAgreementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceTermsOfUseAgreementsAgreementId: t.procedure
    .input(v.object({ 'agreement-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceTermsOfUseAgreementsAgreementId: t.procedure
    .input(v.object({ 'agreement-id': v.string(), body: MicrosoftGraphAgreementSchema }))
    .output(MicrosoftGraphAgreementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdAcceptances: t.procedure
    .input(
      v.object({
        'agreement-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphAgreementAcceptanceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceTermsOfUseAgreementsAgreementIdAcceptances: t.procedure
    .input(v.object({ 'agreement-id': v.string(), body: MicrosoftGraphAgreementAcceptanceSchema }))
    .output(MicrosoftGraphAgreementAcceptanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdAcceptancesCount: t.procedure
    .input(
      v.object({
        'agreement-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdAcceptancesAgreementAcceptanceId: t.procedure
    .input(
      v.object({
        'agreement-id': v.string(),
        'agreementAcceptance-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphAgreementAcceptanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceTermsOfUseAgreementsAgreementIdAcceptancesAgreementAcceptanceId:
    t.procedure
      .input(v.object({ 'agreement-id': v.string(), 'agreementAcceptance-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceTermsOfUseAgreementsAgreementIdAcceptancesAgreementAcceptanceId:
    t.procedure
      .input(
        v.object({
          'agreement-id': v.string(),
          'agreementAcceptance-id': v.string(),
          body: MicrosoftGraphAgreementAcceptanceSchema,
        }),
      )
      .output(MicrosoftGraphAgreementAcceptanceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFile: t.procedure
    .input(
      v.object({
        'agreement-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'localizations'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphAgreementFileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceTermsOfUseAgreementsAgreementIdFile: t.procedure
    .input(v.object({ 'agreement-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceTermsOfUseAgreementsAgreementIdFile: t.procedure
    .input(v.object({ 'agreement-id': v.string(), body: MicrosoftGraphAgreementFileSchema }))
    .output(MicrosoftGraphAgreementFileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizations: t.procedure
    .input(
      v.object({
        'agreement-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'versions'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphAgreementFileLocalizationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizations: t.procedure
    .input(
      v.object({ 'agreement-id': v.string(), body: MicrosoftGraphAgreementFileLocalizationSchema }),
    )
    .output(MicrosoftGraphAgreementFileLocalizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsCount: t.procedure
    .input(
      v.object({
        'agreement-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationId:
    t.procedure
      .input(
        v.object({
          'agreement-id': v.string(),
          'agreementFileLocalization-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'versions'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAgreementFileLocalizationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationId:
    t.procedure
      .input(v.object({ 'agreement-id': v.string(), 'agreementFileLocalization-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationId:
    t.procedure
      .input(
        v.object({
          'agreement-id': v.string(),
          'agreementFileLocalization-id': v.string(),
          body: MicrosoftGraphAgreementFileLocalizationSchema,
        }),
      )
      .output(MicrosoftGraphAgreementFileLocalizationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersions:
    t.procedure
      .input(
        v.object({
          'agreement-id': v.string(),
          'agreementFileLocalization-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'displayName',
                  'fileData',
                  'fileName',
                  'isDefault',
                  'isMajorVersion',
                  'language',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAgreementFileVersionCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersions:
    t.procedure
      .input(
        v.object({
          'agreement-id': v.string(),
          'agreementFileLocalization-id': v.string(),
          body: MicrosoftGraphAgreementFileVersionSchema,
        }),
      )
      .output(MicrosoftGraphAgreementFileVersionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersionsCount:
    t.procedure
      .input(
        v.object({
          'agreement-id': v.string(),
          'agreementFileLocalization-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        v.object({
          'agreement-id': v.string(),
          'agreementFileLocalization-id': v.string(),
          'agreementFileVersion-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'displayName',
                  'fileData',
                  'fileName',
                  'isDefault',
                  'isMajorVersion',
                  'language',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAgreementFileVersionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        v.object({
          'agreement-id': v.string(),
          'agreementFileLocalization-id': v.string(),
          'agreementFileVersion-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        v.object({
          'agreement-id': v.string(),
          'agreementFileLocalization-id': v.string(),
          'agreementFileVersion-id': v.string(),
          body: MicrosoftGraphAgreementFileVersionSchema,
        }),
      )
      .output(MicrosoftGraphAgreementFileVersionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFiles: t.procedure
    .input(
      v.object({
        'agreement-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'versions'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphAgreementFileLocalizationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceTermsOfUseAgreementsAgreementIdFiles: t.procedure
    .input(
      v.object({ 'agreement-id': v.string(), body: MicrosoftGraphAgreementFileLocalizationSchema }),
    )
    .output(MicrosoftGraphAgreementFileLocalizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesCount: t.procedure
    .input(
      v.object({
        'agreement-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationId: t.procedure
    .input(
      v.object({
        'agreement-id': v.string(),
        'agreementFileLocalization-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'versions'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphAgreementFileLocalizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationId:
    t.procedure
      .input(v.object({ 'agreement-id': v.string(), 'agreementFileLocalization-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationId:
    t.procedure
      .input(
        v.object({
          'agreement-id': v.string(),
          'agreementFileLocalization-id': v.string(),
          body: MicrosoftGraphAgreementFileLocalizationSchema,
        }),
      )
      .output(MicrosoftGraphAgreementFileLocalizationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationIdVersions:
    t.procedure
      .input(
        v.object({
          'agreement-id': v.string(),
          'agreementFileLocalization-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'displayName',
                  'fileData',
                  'fileName',
                  'isDefault',
                  'isMajorVersion',
                  'language',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAgreementFileVersionCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationIdVersions:
    t.procedure
      .input(
        v.object({
          'agreement-id': v.string(),
          'agreementFileLocalization-id': v.string(),
          body: MicrosoftGraphAgreementFileVersionSchema,
        }),
      )
      .output(MicrosoftGraphAgreementFileVersionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationIdVersionsCount:
    t.procedure
      .input(
        v.object({
          'agreement-id': v.string(),
          'agreementFileLocalization-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        v.object({
          'agreement-id': v.string(),
          'agreementFileLocalization-id': v.string(),
          'agreementFileVersion-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'displayName',
                  'fileData',
                  'fileName',
                  'isDefault',
                  'isMajorVersion',
                  'language',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAgreementFileVersionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        v.object({
          'agreement-id': v.string(),
          'agreementFileLocalization-id': v.string(),
          'agreementFileVersion-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        v.object({
          'agreement-id': v.string(),
          'agreementFileLocalization-id': v.string(),
          'agreementFileVersion-id': v.string(),
          body: MicrosoftGraphAgreementFileVersionSchema,
        }),
      )
      .output(MicrosoftGraphAgreementFileVersionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
