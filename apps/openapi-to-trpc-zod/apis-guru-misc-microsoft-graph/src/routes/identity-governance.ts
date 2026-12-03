import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        $select: z
          .array(z.enum(['accessReviews', 'appConsent', 'termsOfUse', 'entitlementManagement']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum(['*', 'accessReviews', 'appConsent', 'termsOfUse', 'entitlementManagement']),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
      z.object({
        $select: z
          .array(z.enum(['id', 'definitions', 'historyDefinitions']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'definitions', 'historyDefinitions']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'instances']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAccessReviewsDefinitionsMicrosoftGraphFilterByCurrentUserOnOn: t.procedure
    .input(
      z.object({
        on: MicrosoftGraphAccessReviewScheduleDefinitionFilterByCurrentUserOptionsSchema,
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({
          value: z
            .array(
              z.union([
                MicrosoftGraphAccessReviewScheduleDefinitionSchema,
                z.object({}).nullable(),
              ]),
            )
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionId: t.procedure
    .input(
      z.object({
        'accessReviewScheduleDefinition-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'instances']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAccessReviewScheduleDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionId: t.procedure
    .input(z.object({ 'accessReviewScheduleDefinition-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionId: t.procedure
    .input(
      z.object({
        'accessReviewScheduleDefinition-id': z.string(),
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
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'contactedReviewers', 'decisions', 'stages']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessReviewInstanceCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstances:
    t.procedure
      .input(
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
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
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          on: MicrosoftGraphAccessReviewInstanceFilterByCurrentUserOptionsSchema,
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $orderby: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(
        z.intersection(
          BaseCollectionPaginationCountResponseSchema,
          z.object({
            value: z
              .array(z.union([MicrosoftGraphAccessReviewInstanceSchema, z.object({}).nullable()]))
              .exactOptional(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceId:
    t.procedure
      .input(
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          'accessReviewInstance-id': z.string(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'contactedReviewers', 'decisions', 'stages']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessReviewInstanceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceId:
    t.procedure
      .input(
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          'accessReviewInstance-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceId:
    t.procedure
      .input(
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          'accessReviewInstance-id': z.string(),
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
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          'accessReviewInstance-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
                'id',
                'id desc',
                'createdDateTime',
                'createdDateTime desc',
                'displayName',
                'displayName desc',
                'userPrincipalName',
                'userPrincipalName desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(z.enum(['id', 'createdDateTime', 'displayName', 'userPrincipalName']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessReviewReviewerCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdContactedReviewers:
    t.procedure
      .input(
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          'accessReviewInstance-id': z.string(),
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
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          'accessReviewInstance-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdContactedReviewersAccessReviewReviewerId:
    t.procedure
      .input(
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          'accessReviewInstance-id': z.string(),
          'accessReviewReviewer-id': z.string(),
          $select: z
            .array(z.enum(['id', 'createdDateTime', 'displayName', 'userPrincipalName']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessReviewReviewerSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdContactedReviewersAccessReviewReviewerId:
    t.procedure
      .input(
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          'accessReviewInstance-id': z.string(),
          'accessReviewReviewer-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdContactedReviewersAccessReviewReviewerId:
    t.procedure
      .input(
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          'accessReviewInstance-id': z.string(),
          'accessReviewReviewer-id': z.string(),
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
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          'accessReviewInstance-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessReviewInstanceDecisionItemCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdDecisions:
    t.procedure
      .input(
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          'accessReviewInstance-id': z.string(),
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
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          'accessReviewInstance-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdDecisionsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          'accessReviewInstance-id': z.string(),
          on: MicrosoftGraphAccessReviewInstanceDecisionItemFilterByCurrentUserOptionsSchema,
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $orderby: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(
        z.intersection(
          BaseCollectionPaginationCountResponseSchema,
          z.object({
            value: z
              .array(
                z.union([
                  MicrosoftGraphAccessReviewInstanceDecisionItemSchema,
                  z.object({}).nullable(),
                ]),
              )
              .exactOptional(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdDecisionsAccessReviewInstanceDecisionItemId:
    t.procedure
      .input(
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          'accessReviewInstance-id': z.string(),
          'accessReviewInstanceDecisionItem-id': z.string(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessReviewInstanceDecisionItemSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdDecisionsAccessReviewInstanceDecisionItemId:
    t.procedure
      .input(
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          'accessReviewInstance-id': z.string(),
          'accessReviewInstanceDecisionItem-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdDecisionsAccessReviewInstanceDecisionItemId:
    t.procedure
      .input(
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          'accessReviewInstance-id': z.string(),
          'accessReviewInstanceDecisionItem-id': z.string(),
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
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          'accessReviewInstance-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdMicrosoftGraphApplyDecisions:
    t.procedure
      .input(
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          'accessReviewInstance-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdMicrosoftGraphBatchRecordDecisions:
    t.procedure
      .input(
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          'accessReviewInstance-id': z.string(),
          decision: z.string().nullable().exactOptional(),
          justification: z.string().nullable().exactOptional(),
          principalId: z.string().nullable().exactOptional(),
          resourceId: z.string().nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdMicrosoftGraphResetDecisions:
    t.procedure
      .input(
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          'accessReviewInstance-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdMicrosoftGraphSendReminder:
    t.procedure
      .input(
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          'accessReviewInstance-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdMicrosoftGraphStop:
    t.procedure
      .input(
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          'accessReviewInstance-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStages:
    t.procedure
      .input(
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          'accessReviewInstance-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(
              z.enum([
                'id',
                'endDateTime',
                'fallbackReviewers',
                'reviewers',
                'startDateTime',
                'status',
                'decisions',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'decisions']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessReviewStageCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStages:
    t.procedure
      .input(
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          'accessReviewInstance-id': z.string(),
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
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          'accessReviewInstance-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          'accessReviewInstance-id': z.string(),
          on: MicrosoftGraphAccessReviewStageFilterByCurrentUserOptionsSchema,
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $select: z
            .array(
              z.enum([
                'id',
                'endDateTime',
                'fallbackReviewers',
                'reviewers',
                'startDateTime',
                'status',
                'decisions',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $orderby: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(
        z.intersection(
          BaseCollectionPaginationCountResponseSchema,
          z.object({
            value: z
              .array(z.union([MicrosoftGraphAccessReviewStageSchema, z.object({}).nullable()]))
              .exactOptional(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageId:
    t.procedure
      .input(
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          'accessReviewInstance-id': z.string(),
          'accessReviewStage-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'endDateTime',
                'fallbackReviewers',
                'reviewers',
                'startDateTime',
                'status',
                'decisions',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'decisions']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessReviewStageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageId:
    t.procedure
      .input(
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          'accessReviewInstance-id': z.string(),
          'accessReviewStage-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageId:
    t.procedure
      .input(
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          'accessReviewInstance-id': z.string(),
          'accessReviewStage-id': z.string(),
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
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          'accessReviewInstance-id': z.string(),
          'accessReviewStage-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessReviewInstanceDecisionItemCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageIdDecisions:
    t.procedure
      .input(
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          'accessReviewInstance-id': z.string(),
          'accessReviewStage-id': z.string(),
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
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          'accessReviewInstance-id': z.string(),
          'accessReviewStage-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageIdDecisionsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          'accessReviewInstance-id': z.string(),
          'accessReviewStage-id': z.string(),
          on: MicrosoftGraphAccessReviewInstanceDecisionItemFilterByCurrentUserOptionsSchema,
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $orderby: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(
        z.intersection(
          BaseCollectionPaginationCountResponseSchema,
          z.object({
            value: z
              .array(
                z.union([
                  MicrosoftGraphAccessReviewInstanceDecisionItemSchema,
                  z.object({}).nullable(),
                ]),
              )
              .exactOptional(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageIdDecisionsAccessReviewInstanceDecisionItemId:
    t.procedure
      .input(
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          'accessReviewInstance-id': z.string(),
          'accessReviewStage-id': z.string(),
          'accessReviewInstanceDecisionItem-id': z.string(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessReviewInstanceDecisionItemSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageIdDecisionsAccessReviewInstanceDecisionItemId:
    t.procedure
      .input(
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          'accessReviewInstance-id': z.string(),
          'accessReviewStage-id': z.string(),
          'accessReviewInstanceDecisionItem-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageIdDecisionsAccessReviewInstanceDecisionItemId:
    t.procedure
      .input(
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          'accessReviewInstance-id': z.string(),
          'accessReviewStage-id': z.string(),
          'accessReviewInstanceDecisionItem-id': z.string(),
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
        z.object({
          'accessReviewScheduleDefinition-id': z.string(),
          'accessReviewInstance-id': z.string(),
          'accessReviewStage-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdMicrosoftGraphStop:
    t.procedure
      .input(z.object({ 'accessReviewScheduleDefinition-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsHistoryDefinitions: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'instances']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionId: t.procedure
    .input(
      z.object({
        'accessReviewHistoryDefinition-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'instances']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAccessReviewHistoryDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionId:
    t.procedure.input(z.object({ 'accessReviewHistoryDefinition-id': z.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionId: t.procedure
    .input(
      z.object({
        'accessReviewHistoryDefinition-id': z.string(),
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
        z.object({
          'accessReviewHistoryDefinition-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(
              z.enum([
                'id',
                'downloadUri',
                'expirationDateTime',
                'fulfilledDateTime',
                'reviewHistoryPeriodEndDateTime',
                'reviewHistoryPeriodStartDateTime',
                'runDateTime',
                'status',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessReviewHistoryInstanceCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionIdInstances:
    t.procedure
      .input(
        z.object({
          'accessReviewHistoryDefinition-id': z.string(),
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
        z.object({
          'accessReviewHistoryDefinition-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionIdInstancesAccessReviewHistoryInstanceId:
    t.procedure
      .input(
        z.object({
          'accessReviewHistoryDefinition-id': z.string(),
          'accessReviewHistoryInstance-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'downloadUri',
                'expirationDateTime',
                'fulfilledDateTime',
                'reviewHistoryPeriodEndDateTime',
                'reviewHistoryPeriodStartDateTime',
                'runDateTime',
                'status',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessReviewHistoryInstanceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionIdInstancesAccessReviewHistoryInstanceId:
    t.procedure
      .input(
        z.object({
          'accessReviewHistoryDefinition-id': z.string(),
          'accessReviewHistoryInstance-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionIdInstancesAccessReviewHistoryInstanceId:
    t.procedure
      .input(
        z.object({
          'accessReviewHistoryDefinition-id': z.string(),
          'accessReviewHistoryInstance-id': z.string(),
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
        z.object({
          'accessReviewHistoryDefinition-id': z.string(),
          'accessReviewHistoryInstance-id': z.string(),
        }),
      )
      .output(z.union([MicrosoftGraphAccessReviewHistoryInstanceSchema, z.object({}).nullable()]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAppConsent: t.procedure
    .input(
      z.object({
        $select: z
          .array(z.enum(['id', 'appConsentRequests']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'appConsentRequests']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'appDisplayName',
              'appDisplayName desc',
              'appId',
              'appId desc',
              'pendingScopes',
              'pendingScopes desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'appDisplayName', 'appId', 'pendingScopes', 'userConsentRequests']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'userConsentRequests']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAppConsentAppConsentRequestsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        z.object({
          on: MicrosoftGraphConsentRequestFilterByCurrentUserOptionsSchema,
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $select: z
            .array(
              z.enum(['id', 'appDisplayName', 'appId', 'pendingScopes', 'userConsentRequests']),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $orderby: z
            .array(
              z.enum([
                'id',
                'id desc',
                'appDisplayName',
                'appDisplayName desc',
                'appId',
                'appId desc',
                'pendingScopes',
                'pendingScopes desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(
        z.intersection(
          BaseCollectionPaginationCountResponseSchema,
          z.object({
            value: z
              .array(z.union([MicrosoftGraphAppConsentRequestSchema, z.object({}).nullable()]))
              .exactOptional(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestId: t.procedure
    .input(
      z.object({
        'appConsentRequest-id': z.string(),
        $select: z
          .array(z.enum(['id', 'appDisplayName', 'appId', 'pendingScopes', 'userConsentRequests']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'userConsentRequests']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAppConsentRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestId: t.procedure
    .input(z.object({ 'appConsentRequest-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestId: t.procedure
    .input(
      z.object({ 'appConsentRequest-id': z.string(), body: MicrosoftGraphAppConsentRequestSchema }),
    )
    .output(MicrosoftGraphAppConsentRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequests:
    t.procedure
      .input(
        z.object({
          'appConsentRequest-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'approval']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphUserConsentRequestCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequests:
    t.procedure
      .input(
        z.object({
          'appConsentRequest-id': z.string(),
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
        z.object({
          'appConsentRequest-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        z.object({
          'appConsentRequest-id': z.string(),
          on: MicrosoftGraphConsentRequestFilterByCurrentUserOptionsSchema,
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $orderby: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(
        z.intersection(
          BaseCollectionPaginationCountResponseSchema,
          z.object({
            value: z
              .array(z.union([MicrosoftGraphUserConsentRequestSchema, z.object({}).nullable()]))
              .exactOptional(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestId:
    t.procedure
      .input(
        z.object({
          'appConsentRequest-id': z.string(),
          'userConsentRequest-id': z.string(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'approval']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphUserConsentRequestSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestId:
    t.procedure
      .input(z.object({ 'appConsentRequest-id': z.string(), 'userConsentRequest-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestId:
    t.procedure
      .input(
        z.object({
          'appConsentRequest-id': z.string(),
          'userConsentRequest-id': z.string(),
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
        z.object({
          'appConsentRequest-id': z.string(),
          'userConsentRequest-id': z.string(),
          $select: z
            .array(z.enum(['id', 'stages']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'stages']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphApprovalSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApproval:
    t.procedure
      .input(z.object({ 'appConsentRequest-id': z.string(), 'userConsentRequest-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApproval:
    t.procedure
      .input(
        z.object({
          'appConsentRequest-id': z.string(),
          'userConsentRequest-id': z.string(),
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
        z.object({
          'appConsentRequest-id': z.string(),
          'userConsentRequest-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(
              z.enum([
                'id',
                'assignedToMe',
                'displayName',
                'justification',
                'reviewedBy',
                'reviewedDateTime',
                'reviewResult',
                'status',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphApprovalStageCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApprovalStages:
    t.procedure
      .input(
        z.object({
          'appConsentRequest-id': z.string(),
          'userConsentRequest-id': z.string(),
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
        z.object({
          'appConsentRequest-id': z.string(),
          'userConsentRequest-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApprovalStagesApprovalStageId:
    t.procedure
      .input(
        z.object({
          'appConsentRequest-id': z.string(),
          'userConsentRequest-id': z.string(),
          'approvalStage-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'assignedToMe',
                'displayName',
                'justification',
                'reviewedBy',
                'reviewedDateTime',
                'reviewResult',
                'status',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphApprovalStageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApprovalStagesApprovalStageId:
    t.procedure
      .input(
        z.object({
          'appConsentRequest-id': z.string(),
          'userConsentRequest-id': z.string(),
          'approvalStage-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApprovalStagesApprovalStageId:
    t.procedure
      .input(
        z.object({
          'appConsentRequest-id': z.string(),
          'userConsentRequest-id': z.string(),
          'approvalStage-id': z.string(),
          body: MicrosoftGraphApprovalStageSchema,
        }),
      )
      .output(MicrosoftGraphApprovalStageSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagement: t.procedure
    .input(
      z.object({
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'stages']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'stages']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        z.object({
          on: MicrosoftGraphApprovalFilterByCurrentUserOptionsSchema,
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $select: z
            .array(z.enum(['id', 'stages']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $orderby: z
            .array(z.enum(['id', 'id desc']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(
        z.intersection(
          BaseCollectionPaginationCountResponseSchema,
          z.object({
            value: z
              .array(z.union([MicrosoftGraphApprovalSchema, z.object({}).nullable()]))
              .exactOptional(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalId: t.procedure
    .input(
      z.object({
        'approval-id': z.string(),
        $select: z
          .array(z.enum(['id', 'stages']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'stages']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphApprovalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalId:
    t.procedure.input(z.object({ 'approval-id': z.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalId:
    t.procedure
      .input(z.object({ 'approval-id': z.string(), body: MicrosoftGraphApprovalSchema }))
      .output(MicrosoftGraphApprovalSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalIdStages:
    t.procedure
      .input(
        z.object({
          'approval-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(
              z.enum([
                'id',
                'assignedToMe',
                'displayName',
                'justification',
                'reviewedBy',
                'reviewedDateTime',
                'reviewResult',
                'status',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphApprovalStageCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalIdStages:
    t.procedure
      .input(z.object({ 'approval-id': z.string(), body: MicrosoftGraphApprovalStageSchema }))
      .output(MicrosoftGraphApprovalStageSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalIdStagesCount:
    t.procedure
      .input(
        z.object({
          'approval-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalIdStagesApprovalStageId:
    t.procedure
      .input(
        z.object({
          'approval-id': z.string(),
          'approvalStage-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'assignedToMe',
                'displayName',
                'justification',
                'reviewedBy',
                'reviewedDateTime',
                'reviewResult',
                'status',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphApprovalStageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalIdStagesApprovalStageId:
    t.procedure
      .input(z.object({ 'approval-id': z.string(), 'approvalStage-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalIdStagesApprovalStageId:
    t.procedure
      .input(
        z.object({
          'approval-id': z.string(),
          'approvalStage-id': z.string(),
          body: MicrosoftGraphApprovalStageSchema,
        }),
      )
      .output(MicrosoftGraphApprovalStageSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackages: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'accessPackagesIncompatibleWith',
              'assignmentPolicies',
              'catalog',
              'incompatibleAccessPackages',
              'incompatibleGroups',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAccessPackagesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        z.object({
          on: MicrosoftGraphAccessPackageFilterByCurrentUserOptionsSchema,
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $orderby: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(
        z.intersection(
          BaseCollectionPaginationCountResponseSchema,
          z.object({
            value: z
              .array(z.union([MicrosoftGraphAccessPackageSchema, z.object({}).nullable()]))
              .exactOptional(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageId: t.procedure
    .input(
      z.object({
        'accessPackage-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'accessPackagesIncompatibleWith',
              'assignmentPolicies',
              'catalog',
              'incompatibleAccessPackages',
              'incompatibleGroups',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAccessPackageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageId: t.procedure
    .input(z.object({ 'accessPackage-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageId: t.procedure
    .input(z.object({ 'accessPackage-id': z.string(), body: MicrosoftGraphAccessPackageSchema }))
    .output(MicrosoftGraphAccessPackageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAccessPackagesIncompatibleWith:
    t.procedure
      .input(
        z.object({
          'accessPackage-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(
              z.enum([
                '*',
                'accessPackagesIncompatibleWith',
                'assignmentPolicies',
                'catalog',
                'incompatibleAccessPackages',
                'incompatibleGroups',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessPackageCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAccessPackagesIncompatibleWithCount:
    t.procedure
      .input(
        z.object({
          'accessPackage-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAccessPackagesIncompatibleWithAccessPackageId1:
    t.procedure
      .input(
        z.object({
          'accessPackage-id': z.string(),
          'accessPackage-id1': z.string(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(
              z.enum([
                '*',
                'accessPackagesIncompatibleWith',
                'assignmentPolicies',
                'catalog',
                'incompatibleAccessPackages',
                'incompatibleGroups',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessPackageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPolicies:
    t.procedure
      .input(
        z.object({
          'accessPackage-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'accessPackage', 'catalog', 'questions']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessPackageAssignmentPolicyCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPolicies:
    t.procedure
      .input(
        z.object({
          'accessPackage-id': z.string(),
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
        z.object({
          'accessPackage-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyId:
    t.procedure
      .input(
        z.object({
          'accessPackage-id': z.string(),
          'accessPackageAssignmentPolicy-id': z.string(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'accessPackage', 'catalog', 'questions']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessPackageAssignmentPolicySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyId:
    t.procedure
      .input(
        z.object({
          'accessPackage-id': z.string(),
          'accessPackageAssignmentPolicy-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyId:
    t.procedure
      .input(
        z.object({
          'accessPackage-id': z.string(),
          'accessPackageAssignmentPolicy-id': z.string(),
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
        z.object({
          'accessPackage-id': z.string(),
          'accessPackageAssignmentPolicy-id': z.string(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(
              z.enum([
                '*',
                'accessPackagesIncompatibleWith',
                'assignmentPolicies',
                'catalog',
                'incompatibleAccessPackages',
                'incompatibleGroups',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessPackageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdCatalog:
    t.procedure
      .input(
        z.object({
          'accessPackage-id': z.string(),
          'accessPackageAssignmentPolicy-id': z.string(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'accessPackages']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessPackageCatalogSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestions:
    t.procedure
      .input(
        z.object({
          'accessPackage-id': z.string(),
          'accessPackageAssignmentPolicy-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(
              z.enum(['id', 'isAnswerEditable', 'isRequired', 'localizations', 'sequence', 'text']),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessPackageQuestionCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestions:
    t.procedure
      .input(
        z.object({
          'accessPackage-id': z.string(),
          'accessPackageAssignmentPolicy-id': z.string(),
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
        z.object({
          'accessPackage-id': z.string(),
          'accessPackageAssignmentPolicy-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId:
    t.procedure
      .input(
        z.object({
          'accessPackage-id': z.string(),
          'accessPackageAssignmentPolicy-id': z.string(),
          'accessPackageQuestion-id': z.string(),
          $select: z
            .array(
              z.enum(['id', 'isAnswerEditable', 'isRequired', 'localizations', 'sequence', 'text']),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessPackageQuestionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId:
    t.procedure
      .input(
        z.object({
          'accessPackage-id': z.string(),
          'accessPackageAssignmentPolicy-id': z.string(),
          'accessPackageQuestion-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId:
    t.procedure
      .input(
        z.object({
          'accessPackage-id': z.string(),
          'accessPackageAssignmentPolicy-id': z.string(),
          'accessPackageQuestion-id': z.string(),
          body: MicrosoftGraphAccessPackageQuestionSchema,
        }),
      )
      .output(MicrosoftGraphAccessPackageQuestionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdCatalog: t.procedure
    .input(
      z.object({
        'accessPackage-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'accessPackages']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAccessPackageCatalogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleAccessPackages:
    t.procedure
      .input(
        z.object({
          'accessPackage-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(
              z.enum([
                '*',
                'accessPackagesIncompatibleWith',
                'assignmentPolicies',
                'catalog',
                'incompatibleAccessPackages',
                'incompatibleGroups',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessPackageCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleAccessPackagesCount:
    t.procedure
      .input(
        z.object({
          'accessPackage-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleAccessPackagesRef:
    t.procedure
      .input(
        z.object({
          'accessPackage-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(StringCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleAccessPackagesRef:
    t.procedure
      .input(z.object({ 'accessPackage-id': z.string(), '@odata.id': z.string().exactOptional() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleAccessPackagesAccessPackageId1Ref:
    t.procedure
      .input(
        z.object({
          'accessPackage-id': z.string(),
          'accessPackage-id1': z.string(),
          '@id': z.string().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleGroups:
    t.procedure
      .input(
        z.object({
          'accessPackage-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphGroupCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleGroupsCount:
    t.procedure
      .input(
        z.object({
          'accessPackage-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleGroupsRef:
    t.procedure
      .input(
        z.object({
          'accessPackage-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(StringCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleGroupsRef:
    t.procedure
      .input(z.object({ 'accessPackage-id': z.string(), '@odata.id': z.string().exactOptional() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleGroupsGroupIdRef:
    t.procedure
      .input(
        z.object({
          'accessPackage-id': z.string(),
          'group-id': z.string(),
          '@id': z.string().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdMicrosoftGraphGetApplicablePolicyRequirements:
    t.procedure
      .input(z.object({ 'accessPackage-id': z.string() }))
      .output(
        z.intersection(
          BaseCollectionPaginationCountResponseSchema,
          z.object({
            value: z
              .array(
                z.union([
                  MicrosoftGraphAccessPackageAssignmentRequestRequirementsSchema,
                  z.object({}).nullable(),
                ]),
              )
              .exactOptional(),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentPolicies: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'accessPackage', 'catalog', 'questions']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyId:
    t.procedure
      .input(
        z.object({
          'accessPackageAssignmentPolicy-id': z.string(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'accessPackage', 'catalog', 'questions']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessPackageAssignmentPolicySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyId:
    t.procedure
      .input(
        z.object({
          'accessPackageAssignmentPolicy-id': z.string(),
          body: MicrosoftGraphAccessPackageAssignmentPolicySchema,
        }),
      )
      .output(MicrosoftGraphAccessPackageAssignmentPolicySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyId:
    t.procedure.input(z.object({ 'accessPackageAssignmentPolicy-id': z.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyIdAccessPackage:
    t.procedure
      .input(
        z.object({
          'accessPackageAssignmentPolicy-id': z.string(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(
              z.enum([
                '*',
                'accessPackagesIncompatibleWith',
                'assignmentPolicies',
                'catalog',
                'incompatibleAccessPackages',
                'incompatibleGroups',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessPackageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyIdCatalog:
    t.procedure
      .input(
        z.object({
          'accessPackageAssignmentPolicy-id': z.string(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'accessPackages']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessPackageCatalogSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestions:
    t.procedure
      .input(
        z.object({
          'accessPackageAssignmentPolicy-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(
              z.enum(['id', 'isAnswerEditable', 'isRequired', 'localizations', 'sequence', 'text']),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessPackageQuestionCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestions:
    t.procedure
      .input(
        z.object({
          'accessPackageAssignmentPolicy-id': z.string(),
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
        z.object({
          'accessPackageAssignmentPolicy-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId:
    t.procedure
      .input(
        z.object({
          'accessPackageAssignmentPolicy-id': z.string(),
          'accessPackageQuestion-id': z.string(),
          $select: z
            .array(
              z.enum(['id', 'isAnswerEditable', 'isRequired', 'localizations', 'sequence', 'text']),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessPackageQuestionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId:
    t.procedure
      .input(
        z.object({
          'accessPackageAssignmentPolicy-id': z.string(),
          'accessPackageQuestion-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId:
    t.procedure
      .input(
        z.object({
          'accessPackageAssignmentPolicy-id': z.string(),
          'accessPackageQuestion-id': z.string(),
          body: MicrosoftGraphAccessPackageQuestionSchema,
        }),
      )
      .output(MicrosoftGraphAccessPackageQuestionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentRequests: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'accessPackage', 'assignment', 'requestor']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAssignmentRequestsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        z.object({
          on: MicrosoftGraphAccessPackageAssignmentRequestFilterByCurrentUserOptionsSchema,
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $orderby: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(
        z.intersection(
          BaseCollectionPaginationCountResponseSchema,
          z.object({
            value: z
              .array(
                z.union([
                  MicrosoftGraphAccessPackageAssignmentRequestSchema,
                  z.object({}).nullable(),
                ]),
              )
              .exactOptional(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentRequestsAccessPackageAssignmentRequestId:
    t.procedure
      .input(
        z.object({
          'accessPackageAssignmentRequest-id': z.string(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'accessPackage', 'assignment', 'requestor']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessPackageAssignmentRequestSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementAssignmentRequestsAccessPackageAssignmentRequestId:
    t.procedure
      .input(z.object({ 'accessPackageAssignmentRequest-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceEntitlementManagementAssignmentRequestsAccessPackageAssignmentRequestId:
    t.procedure
      .input(
        z.object({
          'accessPackageAssignmentRequest-id': z.string(),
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
        z.object({
          'accessPackageAssignmentRequest-id': z.string(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(
              z.enum([
                '*',
                'accessPackagesIncompatibleWith',
                'assignmentPolicies',
                'catalog',
                'incompatibleAccessPackages',
                'incompatibleGroups',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessPackageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentRequestsAccessPackageAssignmentRequestIdAssignment:
    t.procedure
      .input(
        z.object({
          'accessPackageAssignmentRequest-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'expiredDateTime',
                'schedule',
                'state',
                'status',
                'accessPackage',
                'assignmentPolicy',
                'target',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'accessPackage', 'assignmentPolicy', 'target']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessPackageAssignmentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementAssignmentRequestsAccessPackageAssignmentRequestIdMicrosoftGraphCancel:
    t.procedure
      .input(z.object({ 'accessPackageAssignmentRequest-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementAssignmentRequestsAccessPackageAssignmentRequestIdMicrosoftGraphReprocess:
    t.procedure
      .input(z.object({ 'accessPackageAssignmentRequest-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentRequestsAccessPackageAssignmentRequestIdRequestor:
    t.procedure
      .input(
        z.object({
          'accessPackageAssignmentRequest-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'displayName',
                'email',
                'objectId',
                'onPremisesSecurityIdentifier',
                'principalName',
                'subjectType',
                'connectedOrganization',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'connectedOrganization']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessPackageSubjectSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignments: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'expiredDateTime',
              'schedule',
              'state',
              'status',
              'accessPackage',
              'assignmentPolicy',
              'target',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'accessPackage', 'assignmentPolicy', 'target']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAssignmentsMicrosoftGraphAdditionalAccess: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'expiredDateTime',
              'schedule',
              'state',
              'status',
              'accessPackage',
              'assignmentPolicy',
              'target',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({
          value: z
            .array(z.union([MicrosoftGraphAccessPackageAssignmentSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAssignmentsMicrosoftGraphAdditionalAccessAccessPackageIdAccessPackageIdIncompatibleAccessPackageIdIncompatibleAccessPackageId:
    t.procedure
      .input(
        z.object({
          accessPackageId: z.string().nullable(),
          incompatibleAccessPackageId: z.string().nullable(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $select: z
            .array(
              z.enum([
                'id',
                'expiredDateTime',
                'schedule',
                'state',
                'status',
                'accessPackage',
                'assignmentPolicy',
                'target',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $orderby: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(
        z.intersection(
          BaseCollectionPaginationCountResponseSchema,
          z.object({
            value: z
              .array(
                z.union([MicrosoftGraphAccessPackageAssignmentSchema, z.object({}).nullable()]),
              )
              .exactOptional(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        z.object({
          on: MicrosoftGraphAccessPackageAssignmentFilterByCurrentUserOptionsSchema,
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $select: z
            .array(
              z.enum([
                'id',
                'expiredDateTime',
                'schedule',
                'state',
                'status',
                'accessPackage',
                'assignmentPolicy',
                'target',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $orderby: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(
        z.intersection(
          BaseCollectionPaginationCountResponseSchema,
          z.object({
            value: z
              .array(
                z.union([MicrosoftGraphAccessPackageAssignmentSchema, z.object({}).nullable()]),
              )
              .exactOptional(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentsAccessPackageAssignmentId: t.procedure
    .input(
      z.object({
        'accessPackageAssignment-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'expiredDateTime',
              'schedule',
              'state',
              'status',
              'accessPackage',
              'assignmentPolicy',
              'target',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'accessPackage', 'assignmentPolicy', 'target']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAccessPackageAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceEntitlementManagementAssignmentsAccessPackageAssignmentId: t.procedure
    .input(z.object({ 'accessPackageAssignment-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceEntitlementManagementAssignmentsAccessPackageAssignmentId: t.procedure
    .input(
      z.object({
        'accessPackageAssignment-id': z.string(),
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
        z.object({
          'accessPackageAssignment-id': z.string(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(
              z.enum([
                '*',
                'accessPackagesIncompatibleWith',
                'assignmentPolicies',
                'catalog',
                'incompatibleAccessPackages',
                'incompatibleGroups',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessPackageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentsAccessPackageAssignmentIdAssignmentPolicy:
    t.procedure
      .input(
        z.object({
          'accessPackageAssignment-id': z.string(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'accessPackage', 'catalog', 'questions']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessPackageAssignmentPolicySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementAssignmentsAccessPackageAssignmentIdMicrosoftGraphReprocess:
    t.procedure.input(z.object({ 'accessPackageAssignment-id': z.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAssignmentsAccessPackageAssignmentIdTarget: t.procedure
    .input(
      z.object({
        'accessPackageAssignment-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'displayName',
              'email',
              'objectId',
              'onPremisesSecurityIdentifier',
              'principalName',
              'subjectType',
              'connectedOrganization',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'connectedOrganization']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAccessPackageSubjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementCatalogs: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'accessPackages']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogId: t.procedure
    .input(
      z.object({
        'accessPackageCatalog-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'accessPackages']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAccessPackageCatalogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogId: t.procedure
    .input(z.object({ 'accessPackageCatalog-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogId: t.procedure
    .input(
      z.object({
        'accessPackageCatalog-id': z.string(),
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
        z.object({
          'accessPackageCatalog-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(
              z.enum([
                '*',
                'accessPackagesIncompatibleWith',
                'assignmentPolicies',
                'catalog',
                'incompatibleAccessPackages',
                'incompatibleGroups',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessPackageCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackages:
    t.procedure
      .input(
        z.object({
          'accessPackageCatalog-id': z.string(),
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
        z.object({
          'accessPackageCatalog-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        z.object({
          'accessPackageCatalog-id': z.string(),
          on: MicrosoftGraphAccessPackageFilterByCurrentUserOptionsSchema,
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $orderby: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(
        z.intersection(
          BaseCollectionPaginationCountResponseSchema,
          z.object({
            value: z
              .array(z.union([MicrosoftGraphAccessPackageSchema, z.object({}).nullable()]))
              .exactOptional(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageId:
    t.procedure
      .input(
        z.object({
          'accessPackageCatalog-id': z.string(),
          'accessPackage-id': z.string(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(
              z.enum([
                '*',
                'accessPackagesIncompatibleWith',
                'assignmentPolicies',
                'catalog',
                'incompatibleAccessPackages',
                'incompatibleGroups',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessPackageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageId:
    t.procedure
      .input(z.object({ 'accessPackageCatalog-id': z.string(), 'accessPackage-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageId:
    t.procedure
      .input(
        z.object({
          'accessPackageCatalog-id': z.string(),
          'accessPackage-id': z.string(),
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
        z.object({
          'accessPackageCatalog-id': z.string(),
          'accessPackage-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(
              z.enum([
                '*',
                'accessPackagesIncompatibleWith',
                'assignmentPolicies',
                'catalog',
                'incompatibleAccessPackages',
                'incompatibleGroups',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessPackageCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAccessPackagesIncompatibleWithCount:
    t.procedure
      .input(
        z.object({
          'accessPackageCatalog-id': z.string(),
          'accessPackage-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAccessPackagesIncompatibleWithAccessPackageId1:
    t.procedure
      .input(
        z.object({
          'accessPackageCatalog-id': z.string(),
          'accessPackage-id': z.string(),
          'accessPackage-id1': z.string(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(
              z.enum([
                '*',
                'accessPackagesIncompatibleWith',
                'assignmentPolicies',
                'catalog',
                'incompatibleAccessPackages',
                'incompatibleGroups',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessPackageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPolicies:
    t.procedure
      .input(
        z.object({
          'accessPackageCatalog-id': z.string(),
          'accessPackage-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'accessPackage', 'catalog', 'questions']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessPackageAssignmentPolicyCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPolicies:
    t.procedure
      .input(
        z.object({
          'accessPackageCatalog-id': z.string(),
          'accessPackage-id': z.string(),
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
        z.object({
          'accessPackageCatalog-id': z.string(),
          'accessPackage-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyId:
    t.procedure
      .input(
        z.object({
          'accessPackageCatalog-id': z.string(),
          'accessPackage-id': z.string(),
          'accessPackageAssignmentPolicy-id': z.string(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'accessPackage', 'catalog', 'questions']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessPackageAssignmentPolicySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyId:
    t.procedure
      .input(
        z.object({
          'accessPackageCatalog-id': z.string(),
          'accessPackage-id': z.string(),
          'accessPackageAssignmentPolicy-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyId:
    t.procedure
      .input(
        z.object({
          'accessPackageCatalog-id': z.string(),
          'accessPackage-id': z.string(),
          'accessPackageAssignmentPolicy-id': z.string(),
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
        z.object({
          'accessPackageCatalog-id': z.string(),
          'accessPackage-id': z.string(),
          'accessPackageAssignmentPolicy-id': z.string(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(
              z.enum([
                '*',
                'accessPackagesIncompatibleWith',
                'assignmentPolicies',
                'catalog',
                'incompatibleAccessPackages',
                'incompatibleGroups',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessPackageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdCatalog:
    t.procedure
      .input(
        z.object({
          'accessPackageCatalog-id': z.string(),
          'accessPackage-id': z.string(),
          'accessPackageAssignmentPolicy-id': z.string(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'accessPackages']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessPackageCatalogSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestions:
    t.procedure
      .input(
        z.object({
          'accessPackageCatalog-id': z.string(),
          'accessPackage-id': z.string(),
          'accessPackageAssignmentPolicy-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(
              z.enum(['id', 'isAnswerEditable', 'isRequired', 'localizations', 'sequence', 'text']),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessPackageQuestionCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestions:
    t.procedure
      .input(
        z.object({
          'accessPackageCatalog-id': z.string(),
          'accessPackage-id': z.string(),
          'accessPackageAssignmentPolicy-id': z.string(),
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
        z.object({
          'accessPackageCatalog-id': z.string(),
          'accessPackage-id': z.string(),
          'accessPackageAssignmentPolicy-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId:
    t.procedure
      .input(
        z.object({
          'accessPackageCatalog-id': z.string(),
          'accessPackage-id': z.string(),
          'accessPackageAssignmentPolicy-id': z.string(),
          'accessPackageQuestion-id': z.string(),
          $select: z
            .array(
              z.enum(['id', 'isAnswerEditable', 'isRequired', 'localizations', 'sequence', 'text']),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessPackageQuestionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId:
    t.procedure
      .input(
        z.object({
          'accessPackageCatalog-id': z.string(),
          'accessPackage-id': z.string(),
          'accessPackageAssignmentPolicy-id': z.string(),
          'accessPackageQuestion-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId:
    t.procedure
      .input(
        z.object({
          'accessPackageCatalog-id': z.string(),
          'accessPackage-id': z.string(),
          'accessPackageAssignmentPolicy-id': z.string(),
          'accessPackageQuestion-id': z.string(),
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
        z.object({
          'accessPackageCatalog-id': z.string(),
          'accessPackage-id': z.string(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'accessPackages']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessPackageCatalogSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleAccessPackages:
    t.procedure
      .input(
        z.object({
          'accessPackageCatalog-id': z.string(),
          'accessPackage-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(
              z.enum([
                '*',
                'accessPackagesIncompatibleWith',
                'assignmentPolicies',
                'catalog',
                'incompatibleAccessPackages',
                'incompatibleGroups',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAccessPackageCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleAccessPackagesCount:
    t.procedure
      .input(
        z.object({
          'accessPackageCatalog-id': z.string(),
          'accessPackage-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleAccessPackagesRef:
    t.procedure
      .input(
        z.object({
          'accessPackageCatalog-id': z.string(),
          'accessPackage-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(StringCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleAccessPackagesRef:
    t.procedure
      .input(
        z.object({
          'accessPackageCatalog-id': z.string(),
          'accessPackage-id': z.string(),
          '@odata.id': z.string().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleAccessPackagesAccessPackageId1Ref:
    t.procedure
      .input(
        z.object({
          'accessPackageCatalog-id': z.string(),
          'accessPackage-id': z.string(),
          'accessPackage-id1': z.string(),
          '@id': z.string().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleGroups:
    t.procedure
      .input(
        z.object({
          'accessPackageCatalog-id': z.string(),
          'accessPackage-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphGroupCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleGroupsCount:
    t.procedure
      .input(
        z.object({
          'accessPackageCatalog-id': z.string(),
          'accessPackage-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleGroupsRef:
    t.procedure
      .input(
        z.object({
          'accessPackageCatalog-id': z.string(),
          'accessPackage-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(StringCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleGroupsRef:
    t.procedure
      .input(
        z.object({
          'accessPackageCatalog-id': z.string(),
          'accessPackage-id': z.string(),
          '@odata.id': z.string().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleGroupsGroupIdRef:
    t.procedure
      .input(
        z.object({
          'accessPackageCatalog-id': z.string(),
          'accessPackage-id': z.string(),
          'group-id': z.string(),
          '@id': z.string().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdMicrosoftGraphGetApplicablePolicyRequirements:
    t.procedure
      .input(z.object({ 'accessPackageCatalog-id': z.string(), 'accessPackage-id': z.string() }))
      .output(
        z.intersection(
          BaseCollectionPaginationCountResponseSchema,
          z.object({
            value: z
              .array(
                z.union([
                  MicrosoftGraphAccessPackageAssignmentRequestRequirementsSchema,
                  z.object({}).nullable(),
                ]),
              )
              .exactOptional(),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementConnectedOrganizations: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'externalSponsors', 'internalSponsors']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationId:
    t.procedure
      .input(
        z.object({
          'connectedOrganization-id': z.string(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'externalSponsors', 'internalSponsors']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphConnectedOrganizationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationId:
    t.procedure.input(z.object({ 'connectedOrganization-id': z.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationId:
    t.procedure
      .input(
        z.object({
          'connectedOrganization-id': z.string(),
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
        z.object({
          'connectedOrganization-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(z.enum(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(z.enum(['id', 'deletedDateTime']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphDirectoryObjectCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsors:
    t.procedure
      .input(
        z.object({
          'connectedOrganization-id': z.string(),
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
        z.object({
          'connectedOrganization-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsorsRef:
    t.procedure
      .input(
        z.object({
          'connectedOrganization-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(z.enum(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(StringCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsorsRef:
    t.procedure
      .input(
        z.object({
          'connectedOrganization-id': z.string(),
          '@odata.id': z.string().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsorsMicrosoftGraphGetAvailableExtensionProperties:
    t.procedure
      .input(
        z.object({
          'connectedOrganization-id': z.string(),
          isSyncedFromOnPremises: z.boolean().nullable().default(false).exactOptional(),
        }),
      )
      .output(
        z.intersection(
          BaseCollectionPaginationCountResponseSchema,
          z.object({ value: z.array(MicrosoftGraphExtensionPropertySchema).exactOptional() }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsorsMicrosoftGraphGetByIds:
    t.procedure
      .input(
        z.object({
          'connectedOrganization-id': z.string(),
          ids: z.array(z.string()).exactOptional(),
          types: z.array(z.string().nullable()).exactOptional(),
        }),
      )
      .output(
        z.intersection(
          BaseCollectionPaginationCountResponseSchema,
          z.object({ value: z.array(MicrosoftGraphDirectoryObjectSchema).exactOptional() }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsorsMicrosoftGraphValidateProperties:
    t.procedure
      .input(
        z.object({
          'connectedOrganization-id': z.string(),
          displayName: z.string().nullable().exactOptional(),
          entityType: z.string().nullable().exactOptional(),
          mailNickname: z.string().nullable().exactOptional(),
          onBehalfOfUserId: z
            .uuid()
            .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
            .nullable()
            .exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsorsDirectoryObjectIdRef:
    t.procedure
      .input(
        z.object({
          'connectedOrganization-id': z.string(),
          'directoryObject-id': z.string(),
          '@id': z.string().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsors:
    t.procedure
      .input(
        z.object({
          'connectedOrganization-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(z.enum(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(z.enum(['id', 'deletedDateTime']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphDirectoryObjectCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsors:
    t.procedure
      .input(
        z.object({
          'connectedOrganization-id': z.string(),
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
        z.object({
          'connectedOrganization-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsorsRef:
    t.procedure
      .input(
        z.object({
          'connectedOrganization-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(z.enum(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(StringCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsorsRef:
    t.procedure
      .input(
        z.object({
          'connectedOrganization-id': z.string(),
          '@odata.id': z.string().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsorsMicrosoftGraphGetAvailableExtensionProperties:
    t.procedure
      .input(
        z.object({
          'connectedOrganization-id': z.string(),
          isSyncedFromOnPremises: z.boolean().nullable().default(false).exactOptional(),
        }),
      )
      .output(
        z.intersection(
          BaseCollectionPaginationCountResponseSchema,
          z.object({ value: z.array(MicrosoftGraphExtensionPropertySchema).exactOptional() }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsorsMicrosoftGraphGetByIds:
    t.procedure
      .input(
        z.object({
          'connectedOrganization-id': z.string(),
          ids: z.array(z.string()).exactOptional(),
          types: z.array(z.string().nullable()).exactOptional(),
        }),
      )
      .output(
        z.intersection(
          BaseCollectionPaginationCountResponseSchema,
          z.object({ value: z.array(MicrosoftGraphDirectoryObjectSchema).exactOptional() }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsorsMicrosoftGraphValidateProperties:
    t.procedure
      .input(
        z.object({
          'connectedOrganization-id': z.string(),
          displayName: z.string().nullable().exactOptional(),
          entityType: z.string().nullable().exactOptional(),
          mailNickname: z.string().nullable().exactOptional(),
          onBehalfOfUserId: z
            .uuid()
            .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
            .nullable()
            .exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsorsDirectoryObjectIdRef:
    t.procedure
      .input(
        z.object({
          'connectedOrganization-id': z.string(),
          'directoryObject-id': z.string(),
          '@id': z.string().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementSettings: t.procedure
    .input(
      z.object({
        $select: z
          .array(
            z.enum([
              'id',
              'durationUntilExternalUserDeletedAfterBlocked',
              'externalUserLifecycleAction',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
      z.object({
        $select: z
          .array(z.enum(['id', 'agreementAcceptances', 'agreements']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'agreementAcceptances', 'agreements']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementAcceptancesAgreementAcceptanceId: t.procedure
    .input(
      z.object({
        'agreementAcceptance-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAgreementAcceptanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceTermsOfUseAgreementAcceptancesAgreementAcceptanceId: t.procedure
    .input(z.object({ 'agreementAcceptance-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceTermsOfUseAgreementAcceptancesAgreementAcceptanceId: t.procedure
    .input(
      z.object({
        'agreementAcceptance-id': z.string(),
        body: MicrosoftGraphAgreementAcceptanceSchema,
      }),
    )
    .output(MicrosoftGraphAgreementAcceptanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreements: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'acceptances', 'file', 'files']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementId: t.procedure
    .input(
      z.object({
        'agreement-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'acceptances', 'file', 'files']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAgreementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceTermsOfUseAgreementsAgreementId: t.procedure
    .input(z.object({ 'agreement-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceTermsOfUseAgreementsAgreementId: t.procedure
    .input(z.object({ 'agreement-id': z.string(), body: MicrosoftGraphAgreementSchema }))
    .output(MicrosoftGraphAgreementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdAcceptances: t.procedure
    .input(
      z.object({
        'agreement-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAgreementAcceptanceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceTermsOfUseAgreementsAgreementIdAcceptances: t.procedure
    .input(z.object({ 'agreement-id': z.string(), body: MicrosoftGraphAgreementAcceptanceSchema }))
    .output(MicrosoftGraphAgreementAcceptanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdAcceptancesCount: t.procedure
    .input(
      z.object({
        'agreement-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdAcceptancesAgreementAcceptanceId: t.procedure
    .input(
      z.object({
        'agreement-id': z.string(),
        'agreementAcceptance-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAgreementAcceptanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceTermsOfUseAgreementsAgreementIdAcceptancesAgreementAcceptanceId:
    t.procedure
      .input(z.object({ 'agreement-id': z.string(), 'agreementAcceptance-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceTermsOfUseAgreementsAgreementIdAcceptancesAgreementAcceptanceId:
    t.procedure
      .input(
        z.object({
          'agreement-id': z.string(),
          'agreementAcceptance-id': z.string(),
          body: MicrosoftGraphAgreementAcceptanceSchema,
        }),
      )
      .output(MicrosoftGraphAgreementAcceptanceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFile: t.procedure
    .input(
      z.object({
        'agreement-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'localizations']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAgreementFileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceTermsOfUseAgreementsAgreementIdFile: t.procedure
    .input(z.object({ 'agreement-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceTermsOfUseAgreementsAgreementIdFile: t.procedure
    .input(z.object({ 'agreement-id': z.string(), body: MicrosoftGraphAgreementFileSchema }))
    .output(MicrosoftGraphAgreementFileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizations: t.procedure
    .input(
      z.object({
        'agreement-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'versions']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAgreementFileLocalizationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizations: t.procedure
    .input(
      z.object({ 'agreement-id': z.string(), body: MicrosoftGraphAgreementFileLocalizationSchema }),
    )
    .output(MicrosoftGraphAgreementFileLocalizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsCount: t.procedure
    .input(
      z.object({
        'agreement-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationId:
    t.procedure
      .input(
        z.object({
          'agreement-id': z.string(),
          'agreementFileLocalization-id': z.string(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'versions']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAgreementFileLocalizationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationId:
    t.procedure
      .input(z.object({ 'agreement-id': z.string(), 'agreementFileLocalization-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationId:
    t.procedure
      .input(
        z.object({
          'agreement-id': z.string(),
          'agreementFileLocalization-id': z.string(),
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
        z.object({
          'agreement-id': z.string(),
          'agreementFileLocalization-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(
              z.enum([
                'id',
                'createdDateTime',
                'displayName',
                'fileData',
                'fileName',
                'isDefault',
                'isMajorVersion',
                'language',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAgreementFileVersionCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersions:
    t.procedure
      .input(
        z.object({
          'agreement-id': z.string(),
          'agreementFileLocalization-id': z.string(),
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
        z.object({
          'agreement-id': z.string(),
          'agreementFileLocalization-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        z.object({
          'agreement-id': z.string(),
          'agreementFileLocalization-id': z.string(),
          'agreementFileVersion-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'createdDateTime',
                'displayName',
                'fileData',
                'fileName',
                'isDefault',
                'isMajorVersion',
                'language',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAgreementFileVersionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        z.object({
          'agreement-id': z.string(),
          'agreementFileLocalization-id': z.string(),
          'agreementFileVersion-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        z.object({
          'agreement-id': z.string(),
          'agreementFileLocalization-id': z.string(),
          'agreementFileVersion-id': z.string(),
          body: MicrosoftGraphAgreementFileVersionSchema,
        }),
      )
      .output(MicrosoftGraphAgreementFileVersionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFiles: t.procedure
    .input(
      z.object({
        'agreement-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'versions']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAgreementFileLocalizationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceTermsOfUseAgreementsAgreementIdFiles: t.procedure
    .input(
      z.object({ 'agreement-id': z.string(), body: MicrosoftGraphAgreementFileLocalizationSchema }),
    )
    .output(MicrosoftGraphAgreementFileLocalizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesCount: t.procedure
    .input(
      z.object({
        'agreement-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationId: t.procedure
    .input(
      z.object({
        'agreement-id': z.string(),
        'agreementFileLocalization-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'versions']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAgreementFileLocalizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationId:
    t.procedure
      .input(z.object({ 'agreement-id': z.string(), 'agreementFileLocalization-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationId:
    t.procedure
      .input(
        z.object({
          'agreement-id': z.string(),
          'agreementFileLocalization-id': z.string(),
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
        z.object({
          'agreement-id': z.string(),
          'agreementFileLocalization-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(
              z.enum([
                'id',
                'createdDateTime',
                'displayName',
                'fileData',
                'fileName',
                'isDefault',
                'isMajorVersion',
                'language',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAgreementFileVersionCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationIdVersions:
    t.procedure
      .input(
        z.object({
          'agreement-id': z.string(),
          'agreementFileLocalization-id': z.string(),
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
        z.object({
          'agreement-id': z.string(),
          'agreementFileLocalization-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        z.object({
          'agreement-id': z.string(),
          'agreementFileLocalization-id': z.string(),
          'agreementFileVersion-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'createdDateTime',
                'displayName',
                'fileData',
                'fileName',
                'isDefault',
                'isMajorVersion',
                'language',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAgreementFileVersionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        z.object({
          'agreement-id': z.string(),
          'agreementFileLocalization-id': z.string(),
          'agreementFileVersion-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        z.object({
          'agreement-id': z.string(),
          'agreementFileLocalization-id': z.string(),
          'agreementFileVersion-id': z.string(),
          body: MicrosoftGraphAgreementFileVersionSchema,
        }),
      )
      .output(MicrosoftGraphAgreementFileVersionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
