import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  MicrosoftGraphAccessPackageAssignmentFilterByCurrentUserOptionsSchema,
  MicrosoftGraphAccessPackageAssignmentPolicySchema,
  MicrosoftGraphAccessPackageAssignmentRequestFilterByCurrentUserOptionsSchema,
  MicrosoftGraphAccessPackageAssignmentRequestSchema,
  MicrosoftGraphAccessPackageAssignmentSchema,
  MicrosoftGraphAccessPackageCatalogSchema,
  MicrosoftGraphAccessPackageFilterByCurrentUserOptionsSchema,
  MicrosoftGraphAccessPackageSchema,
  MicrosoftGraphAccessReviewHistoryDefinitionSchema,
  MicrosoftGraphAccessReviewInstanceDecisionItemFilterByCurrentUserOptionsSchema,
  MicrosoftGraphAccessReviewInstanceFilterByCurrentUserOptionsSchema,
  MicrosoftGraphAccessReviewScheduleDefinitionFilterByCurrentUserOptionsSchema,
  MicrosoftGraphAccessReviewScheduleDefinitionSchema,
  MicrosoftGraphAccessReviewSetSchema,
  MicrosoftGraphAccessReviewStageFilterByCurrentUserOptionsSchema,
  MicrosoftGraphAgreementAcceptanceSchema,
  MicrosoftGraphAgreementSchema,
  MicrosoftGraphAppConsentApprovalRouteSchema,
  MicrosoftGraphAppConsentRequestSchema,
  MicrosoftGraphApprovalFilterByCurrentUserOptionsSchema,
  MicrosoftGraphApprovalSchema,
  MicrosoftGraphConnectedOrganizationSchema,
  MicrosoftGraphConsentRequestFilterByCurrentUserOptionsSchema,
  MicrosoftGraphEntitlementManagementSchema,
  MicrosoftGraphEntitlementManagementSettingsSchema,
  MicrosoftGraphIdentityGovernanceSchema,
  MicrosoftGraphTermsOfUseContainerSchema,
} from '../components'

export const getIdentityGovernance = os
  .route({
    method: 'GET',
    path: '/identityGovernance',
    tags: ['identityGovernance.identityGovernance'],
    summary: 'Get identityGovernance',
  })
  .input(
    v.object({
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['accessReviews', 'appConsent', 'termsOfUse', 'entitlementManagement']),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['*', 'accessReviews', 'appConsent', 'termsOfUse', 'entitlementManagement']),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityGovernance = os
  .route({
    method: 'PATCH',
    path: '/identityGovernance',
    tags: ['identityGovernance.identityGovernance'],
    summary: 'Update identityGovernance',
  })
  .input(MicrosoftGraphIdentityGovernanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAccessReviews = os
  .route({
    method: 'GET',
    path: '/identityGovernance/accessReviews',
    tags: ['identityGovernance.accessReviewSet'],
    summary: 'Get accessReviews from identityGovernance',
  })
  .input(
    v.object({
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'definitions', 'historyDefinitions'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'definitions', 'historyDefinitions'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceAccessReviews = os
  .route({
    method: 'DELETE',
    path: '/identityGovernance/accessReviews',
    tags: ['identityGovernance.accessReviewSet'],
    summary: 'Delete navigation property accessReviews for identityGovernance',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityGovernanceAccessReviews = os
  .route({
    method: 'PATCH',
    path: '/identityGovernance/accessReviews',
    tags: ['identityGovernance.accessReviewSet'],
    summary: 'Update the navigation property accessReviews in identityGovernance',
  })
  .input(MicrosoftGraphAccessReviewSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAccessReviewsDefinitions = os
  .route({
    method: 'GET',
    path: '/identityGovernance/accessReviews/definitions',
    tags: ['identityGovernance.accessReviewSet'],
    summary: 'List definitions',
    description: 'Get a list of the accessReviewScheduleDefinition objects and their properties.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'instances'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceAccessReviewsDefinitions = os
  .route({
    method: 'POST',
    path: '/identityGovernance/accessReviews/definitions',
    tags: ['identityGovernance.accessReviewSet'],
    summary: 'Create definitions',
    description: 'Create a new accessReviewScheduleDefinition object.',
    successStatus: 201,
  })
  .input(MicrosoftGraphAccessReviewScheduleDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAccessReviewsDefinitionsCount = os
  .route({
    method: 'GET',
    path: '/identityGovernance/accessReviews/definitions/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAccessReviewsDefinitionsMicrosoftGraphFilterByCurrentUserOnOn = os
  .route({
    method: 'GET',
    path: "/identityGovernance/accessReviews/definitions/microsoft.graph.filterByCurrentUser(on='{on}')",
    tags: ['identityGovernance.Functions'],
    summary: 'Invoke function filterByCurrentUser',
  })
  .input(
    v.object({
      on: MicrosoftGraphAccessReviewScheduleDefinitionFilterByCurrentUserOptionsSchema,
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionId = os
  .route({
    method: 'GET',
    path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}',
    tags: ['identityGovernance.accessReviewSet'],
    summary: 'Get definitions from identityGovernance',
    description: 'Represents the template and scheduling for an access review.',
  })
  .input(
    v.object({
      'accessReviewScheduleDefinition-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'instances'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionId = os
  .route({
    method: 'DELETE',
    path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}',
    tags: ['identityGovernance.accessReviewSet'],
    summary: 'Delete navigation property definitions for identityGovernance',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'accessReviewScheduleDefinition-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionId = os
  .route({
    method: 'PATCH',
    path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}',
    tags: ['identityGovernance.accessReviewSet'],
    summary: 'Update the navigation property definitions in identityGovernance',
  })
  .input(v.object({ 'accessReviewScheduleDefinition-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstances =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances',
      tags: ['identityGovernance.accessReviewSet'],
      summary: 'List instances',
      description: 'Get a list of the accessReviewInstance objects and their properties.',
    })
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'contactedReviewers', 'decisions', 'stages'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstances =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances',
      tags: ['identityGovernance.accessReviewSet'],
      summary: 'Create new navigation property to instances for identityGovernance',
      successStatus: 201,
    })
    .input(v.object({ 'accessReviewScheduleDefinition-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesCount =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesMicrosoftGraphFilterByCurrentUserOnOn =
  os
    .route({
      method: 'GET',
      path: "/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/microsoft.graph.filterByCurrentUser(on='{on}')",
      tags: ['identityGovernance.Functions'],
      summary: 'Invoke function filterByCurrentUser',
    })
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        on: MicrosoftGraphAccessReviewInstanceFilterByCurrentUserOptionsSchema,
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceId =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}',
      tags: ['identityGovernance.accessReviewSet'],
      summary: 'Get instances from identityGovernance',
      description:
        'If the accessReviewScheduleDefinition is a recurring access review, instances represent each recurrence. A review that does not recur will have exactly one instance. Instances also represent each unique resource under review in the accessReviewScheduleDefinition. If a review has multiple resources and multiple instances, each resource will have a unique instance for each recurrence.',
    })
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        'accessReviewInstance-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'contactedReviewers', 'decisions', 'stages'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceId =
  os
    .route({
      method: 'DELETE',
      path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}',
      tags: ['identityGovernance.accessReviewSet'],
      summary: 'Delete navigation property instances for identityGovernance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        'accessReviewInstance-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceId =
  os
    .route({
      method: 'PATCH',
      path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}',
      tags: ['identityGovernance.accessReviewSet'],
      summary: 'Update the navigation property instances in identityGovernance',
    })
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        'accessReviewInstance-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdContactedReviewers =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/contactedReviewers',
      tags: ['identityGovernance.accessReviewSet'],
      summary: 'List contactedReviewers',
      description:
        'Get the reviewers for an access review instance, irrespective of whether or not they have received a notification. The reviewers are represented by an accessReviewReviewer object. A list of zero or more objects are returned, including all of their nested properties.',
    })
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        'accessReviewInstance-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'createdDateTime', 'displayName', 'userPrincipalName'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdContactedReviewers =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/contactedReviewers',
      tags: ['identityGovernance.accessReviewSet'],
      summary: 'Create new navigation property to contactedReviewers for identityGovernance',
      successStatus: 201,
    })
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        'accessReviewInstance-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdContactedReviewersCount =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/contactedReviewers/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        'accessReviewInstance-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdContactedReviewersAccessReviewReviewerId =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/contactedReviewers/{accessReviewReviewer-id}',
      tags: ['identityGovernance.accessReviewSet'],
      summary: 'Get contactedReviewers from identityGovernance',
      description:
        'Returns the collection of reviewers who were contacted to complete this review. While the reviewers and fallbackReviewers properties of the accessReviewScheduleDefinition might specify group owners or managers as reviewers, contactedReviewers returns their individual identities. Supports $select. Read-only.',
    })
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        'accessReviewInstance-id': v.string(),
        'accessReviewReviewer-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'createdDateTime', 'displayName', 'userPrincipalName'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdContactedReviewersAccessReviewReviewerId =
  os
    .route({
      method: 'DELETE',
      path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/contactedReviewers/{accessReviewReviewer-id}',
      tags: ['identityGovernance.accessReviewSet'],
      summary: 'Delete navigation property contactedReviewers for identityGovernance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        'accessReviewInstance-id': v.string(),
        'accessReviewReviewer-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdContactedReviewersAccessReviewReviewerId =
  os
    .route({
      method: 'PATCH',
      path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/contactedReviewers/{accessReviewReviewer-id}',
      tags: ['identityGovernance.accessReviewSet'],
      summary: 'Update the navigation property contactedReviewers in identityGovernance',
    })
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        'accessReviewInstance-id': v.string(),
        'accessReviewReviewer-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdDecisions =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/decisions',
      tags: ['identityGovernance.accessReviewSet'],
      summary: 'List decisions',
      description:
        'Get the accessReviewInstanceDecisionItem resources from the decisions navigation property on a given accessReviewInstance. A list of zero or more accessReviewInstanceDecisionItem objects are returned, including all of their nested properties.',
    })
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        'accessReviewInstance-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdDecisions =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/decisions',
      tags: ['identityGovernance.accessReviewSet'],
      summary: 'Create new navigation property to decisions for identityGovernance',
      successStatus: 201,
    })
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        'accessReviewInstance-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdDecisionsCount =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/decisions/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        'accessReviewInstance-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdDecisionsMicrosoftGraphFilterByCurrentUserOnOn =
  os
    .route({
      method: 'GET',
      path: "/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/decisions/microsoft.graph.filterByCurrentUser(on='{on}')",
      tags: ['identityGovernance.Functions'],
      summary: 'Invoke function filterByCurrentUser',
    })
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        'accessReviewInstance-id': v.string(),
        on: MicrosoftGraphAccessReviewInstanceDecisionItemFilterByCurrentUserOptionsSchema,
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdDecisionsAccessReviewInstanceDecisionItemId =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/decisions/{accessReviewInstanceDecisionItem-id}',
      tags: ['identityGovernance.accessReviewSet'],
      summary: 'Get decisions from identityGovernance',
      description:
        'Each user reviewed in an accessReviewInstance has a decision item representing if they were approved, denied, or not yet reviewed.',
    })
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        'accessReviewInstance-id': v.string(),
        'accessReviewInstanceDecisionItem-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdDecisionsAccessReviewInstanceDecisionItemId =
  os
    .route({
      method: 'DELETE',
      path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/decisions/{accessReviewInstanceDecisionItem-id}',
      tags: ['identityGovernance.accessReviewSet'],
      summary: 'Delete navigation property decisions for identityGovernance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        'accessReviewInstance-id': v.string(),
        'accessReviewInstanceDecisionItem-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdDecisionsAccessReviewInstanceDecisionItemId =
  os
    .route({
      method: 'PATCH',
      path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/decisions/{accessReviewInstanceDecisionItem-id}',
      tags: ['identityGovernance.accessReviewSet'],
      summary: 'Update the navigation property decisions in identityGovernance',
    })
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        'accessReviewInstance-id': v.string(),
        'accessReviewInstanceDecisionItem-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdMicrosoftGraphAcceptRecommendations =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/microsoft.graph.acceptRecommendations',
      tags: ['identityGovernance.Actions'],
      summary: 'Invoke action acceptRecommendations',
      description:
        'Allows the acceptance of recommendations on all accessReviewInstanceDecisionItem objects that have not been reviewed on an accessReviewInstance object for which the calling user is a reviewer.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        'accessReviewInstance-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdMicrosoftGraphApplyDecisions =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/microsoft.graph.applyDecisions',
      tags: ['identityGovernance.Actions'],
      summary: 'Invoke action applyDecisions',
      description:
        "Apply review decisions on an accessReviewInstance if the decisions were not applied automatically because the autoApplyDecisionsEnabled property is `false` in the review's accessReviewScheduleSettings. The status of the accessReviewInstance must be `Completed` to call this method.",
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        'accessReviewInstance-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdMicrosoftGraphBatchRecordDecisions =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/microsoft.graph.batchRecordDecisions',
      tags: ['identityGovernance.Actions'],
      summary: 'Invoke action batchRecordDecisions',
      description:
        'Enables reviewers to review all accessReviewInstanceDecisionItem objects in batches by using **principalId**, **resourceId**, or neither.',
      successStatus: 204,
      successDescription: 'Success',
    })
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdMicrosoftGraphResetDecisions =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/microsoft.graph.resetDecisions',
      tags: ['identityGovernance.Actions'],
      summary: 'Invoke action resetDecisions',
      description:
        'Resets all accessReviewInstanceDecisionItem objects on an accessReviewInstance to `notReviewed`.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        'accessReviewInstance-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdMicrosoftGraphSendReminder =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/microsoft.graph.sendReminder',
      tags: ['identityGovernance.Actions'],
      summary: 'Invoke action sendReminder',
      description: 'Send a reminder to the reviewers of an active accessReviewInstance.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        'accessReviewInstance-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdMicrosoftGraphStop =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/microsoft.graph.stop',
      tags: ['identityGovernance.Actions'],
      summary: 'Invoke action stop',
      description:
        'Stop a currently active accessReviewInstance. After the access review instance stops, the instance status is marked as `Completed`, the reviewers can no longer give input, and the access review decisions are applied. Stopping an instance will not stop future instances. To prevent a recurring access review from starting future instances, update the schedule definition to change its scheduled end date.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        'accessReviewInstance-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStages =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/stages',
      tags: ['identityGovernance.accessReviewSet'],
      summary: 'List stages (of an access review)',
      description: 'Retrieve the stages in a multi-stage access review instance.',
    })
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        'accessReviewInstance-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'decisions'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStages =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/stages',
      tags: ['identityGovernance.accessReviewSet'],
      summary: 'Create new navigation property to stages for identityGovernance',
      successStatus: 201,
    })
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        'accessReviewInstance-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesCount =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/stages/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        'accessReviewInstance-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesMicrosoftGraphFilterByCurrentUserOnOn =
  os
    .route({
      method: 'GET',
      path: "/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/stages/microsoft.graph.filterByCurrentUser(on='{on}')",
      tags: ['identityGovernance.Functions'],
      summary: 'Invoke function filterByCurrentUser',
    })
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        'accessReviewInstance-id': v.string(),
        on: MicrosoftGraphAccessReviewStageFilterByCurrentUserOptionsSchema,
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageId =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/stages/{accessReviewStage-id}',
      tags: ['identityGovernance.accessReviewSet'],
      summary: 'Get stages from identityGovernance',
      description:
        'If the instance has multiple stages, this returns the collection of stages. A new stage will only be created when the previous stage ends. The existence, number, and settings of stages on a review instance are created based on the accessReviewStageSettings on the parent accessReviewScheduleDefinition.',
    })
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        'accessReviewInstance-id': v.string(),
        'accessReviewStage-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'decisions'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageId =
  os
    .route({
      method: 'DELETE',
      path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/stages/{accessReviewStage-id}',
      tags: ['identityGovernance.accessReviewSet'],
      summary: 'Delete navigation property stages for identityGovernance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        'accessReviewInstance-id': v.string(),
        'accessReviewStage-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageId =
  os
    .route({
      method: 'PATCH',
      path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/stages/{accessReviewStage-id}',
      tags: ['identityGovernance.accessReviewSet'],
      summary: 'Update the navigation property stages in identityGovernance',
    })
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        'accessReviewInstance-id': v.string(),
        'accessReviewStage-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageIdDecisions =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/stages/{accessReviewStage-id}/decisions',
      tags: ['identityGovernance.accessReviewSet'],
      summary: 'List decisions (from a multi-stage access review)',
      description:
        'Get the decisions from a stage in a multi-stage access review. The decisions in an accessReviewStage object are represented by an accessReviewInstanceDecisionItem object.',
    })
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        'accessReviewInstance-id': v.string(),
        'accessReviewStage-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageIdDecisions =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/stages/{accessReviewStage-id}/decisions',
      tags: ['identityGovernance.accessReviewSet'],
      summary: 'Create new navigation property to decisions for identityGovernance',
      successStatus: 201,
    })
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        'accessReviewInstance-id': v.string(),
        'accessReviewStage-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageIdDecisionsCount =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/stages/{accessReviewStage-id}/decisions/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        'accessReviewInstance-id': v.string(),
        'accessReviewStage-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageIdDecisionsMicrosoftGraphFilterByCurrentUserOnOn =
  os
    .route({
      method: 'GET',
      path: "/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/stages/{accessReviewStage-id}/decisions/microsoft.graph.filterByCurrentUser(on='{on}')",
      tags: ['identityGovernance.Functions'],
      summary: 'Invoke function filterByCurrentUser',
    })
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        'accessReviewInstance-id': v.string(),
        'accessReviewStage-id': v.string(),
        on: MicrosoftGraphAccessReviewInstanceDecisionItemFilterByCurrentUserOptionsSchema,
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageIdDecisionsAccessReviewInstanceDecisionItemId =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/stages/{accessReviewStage-id}/decisions/{accessReviewInstanceDecisionItem-id}',
      tags: ['identityGovernance.accessReviewSet'],
      summary: 'Get decisions from identityGovernance',
      description:
        'Each user reviewed in an accessReviewStage has a decision item representing if they were approved, denied, or not yet reviewed.',
    })
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        'accessReviewInstance-id': v.string(),
        'accessReviewStage-id': v.string(),
        'accessReviewInstanceDecisionItem-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageIdDecisionsAccessReviewInstanceDecisionItemId =
  os
    .route({
      method: 'DELETE',
      path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/stages/{accessReviewStage-id}/decisions/{accessReviewInstanceDecisionItem-id}',
      tags: ['identityGovernance.accessReviewSet'],
      summary: 'Delete navigation property decisions for identityGovernance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        'accessReviewInstance-id': v.string(),
        'accessReviewStage-id': v.string(),
        'accessReviewInstanceDecisionItem-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageIdDecisionsAccessReviewInstanceDecisionItemId =
  os
    .route({
      method: 'PATCH',
      path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/stages/{accessReviewStage-id}/decisions/{accessReviewInstanceDecisionItem-id}',
      tags: ['identityGovernance.accessReviewSet'],
      summary: 'Update the navigation property decisions in identityGovernance',
    })
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        'accessReviewInstance-id': v.string(),
        'accessReviewStage-id': v.string(),
        'accessReviewInstanceDecisionItem-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageIdMicrosoftGraphStop =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/stages/{accessReviewStage-id}/microsoft.graph.stop',
      tags: ['identityGovernance.Actions'],
      summary: 'Invoke action stop',
      description:
        'Stop an access review stage that is `inProgress`. After the access review stage stops, the stage **status** will be `Completed` and the reviewers can no longer give input. If there are subsequent stages that depend on the completed stage, the next stage will be created.  The accessReviewInstanceDecisionItem objects will always reflect the last decisions recorded across all stages at that given time, regardless of the status of the stages.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'accessReviewScheduleDefinition-id': v.string(),
        'accessReviewInstance-id': v.string(),
        'accessReviewStage-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdMicrosoftGraphStop =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/microsoft.graph.stop',
      tags: ['identityGovernance.Actions'],
      summary: 'Invoke action stop',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'accessReviewScheduleDefinition-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAccessReviewsHistoryDefinitions = os
  .route({
    method: 'GET',
    path: '/identityGovernance/accessReviews/historyDefinitions',
    tags: ['identityGovernance.accessReviewSet'],
    summary: 'List historyDefinitions',
    description:
      'Retrieve the accessReviewHistoryDefinition objects created in the last 30 days, including all nested properties.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'instances'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceAccessReviewsHistoryDefinitions = os
  .route({
    method: 'POST',
    path: '/identityGovernance/accessReviews/historyDefinitions',
    tags: ['identityGovernance.accessReviewSet'],
    summary: 'Create historyDefinitions',
    description: 'Create a new accessReviewHistoryDefinition object.',
    successStatus: 201,
  })
  .input(MicrosoftGraphAccessReviewHistoryDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAccessReviewsHistoryDefinitionsCount = os
  .route({
    method: 'GET',
    path: '/identityGovernance/accessReviews/historyDefinitions/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionId =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/accessReviews/historyDefinitions/{accessReviewHistoryDefinition-id}',
      tags: ['identityGovernance.accessReviewSet'],
      summary: 'Get historyDefinitions from identityGovernance',
      description:
        'Represents a collection of access review history data and the scopes used to collect that data.',
    })
    .input(
      v.object({
        'accessReviewHistoryDefinition-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'instances'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionId =
  os
    .route({
      method: 'DELETE',
      path: '/identityGovernance/accessReviews/historyDefinitions/{accessReviewHistoryDefinition-id}',
      tags: ['identityGovernance.accessReviewSet'],
      summary: 'Delete navigation property historyDefinitions for identityGovernance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'accessReviewHistoryDefinition-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionId =
  os
    .route({
      method: 'PATCH',
      path: '/identityGovernance/accessReviews/historyDefinitions/{accessReviewHistoryDefinition-id}',
      tags: ['identityGovernance.accessReviewSet'],
      summary: 'Update the navigation property historyDefinitions in identityGovernance',
    })
    .input(v.object({ 'accessReviewHistoryDefinition-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionIdInstances =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/accessReviews/historyDefinitions/{accessReviewHistoryDefinition-id}/instances',
      tags: ['identityGovernance.accessReviewSet'],
      summary: 'List instances (of an accessReviewHistoryDefinition)',
      description:
        'Retrieve the instances of an access review history definition created in the last 30 days.',
    })
    .input(
      v.object({
        'accessReviewHistoryDefinition-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionIdInstances =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/accessReviews/historyDefinitions/{accessReviewHistoryDefinition-id}/instances',
      tags: ['identityGovernance.accessReviewSet'],
      summary: 'Create new navigation property to instances for identityGovernance',
      successStatus: 201,
    })
    .input(v.object({ 'accessReviewHistoryDefinition-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionIdInstancesCount =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/accessReviews/historyDefinitions/{accessReviewHistoryDefinition-id}/instances/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'accessReviewHistoryDefinition-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionIdInstancesAccessReviewHistoryInstanceId =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/accessReviews/historyDefinitions/{accessReviewHistoryDefinition-id}/instances/{accessReviewHistoryInstance-id}',
      tags: ['identityGovernance.accessReviewSet'],
      summary: 'Get instances from identityGovernance',
      description:
        'If the accessReviewHistoryDefinition is a recurring definition, instances represent each recurrence. A definition that does not recur will have exactly one instance.',
    })
    .input(
      v.object({
        'accessReviewHistoryDefinition-id': v.string(),
        'accessReviewHistoryInstance-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionIdInstancesAccessReviewHistoryInstanceId =
  os
    .route({
      method: 'DELETE',
      path: '/identityGovernance/accessReviews/historyDefinitions/{accessReviewHistoryDefinition-id}/instances/{accessReviewHistoryInstance-id}',
      tags: ['identityGovernance.accessReviewSet'],
      summary: 'Delete navigation property instances for identityGovernance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'accessReviewHistoryDefinition-id': v.string(),
        'accessReviewHistoryInstance-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionIdInstancesAccessReviewHistoryInstanceId =
  os
    .route({
      method: 'PATCH',
      path: '/identityGovernance/accessReviews/historyDefinitions/{accessReviewHistoryDefinition-id}/instances/{accessReviewHistoryInstance-id}',
      tags: ['identityGovernance.accessReviewSet'],
      summary: 'Update the navigation property instances in identityGovernance',
    })
    .input(
      v.object({
        'accessReviewHistoryDefinition-id': v.string(),
        'accessReviewHistoryInstance-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionIdInstancesAccessReviewHistoryInstanceIdMicrosoftGraphGenerateDownloadUri =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/accessReviews/historyDefinitions/{accessReviewHistoryDefinition-id}/instances/{accessReviewHistoryInstance-id}/microsoft.graph.generateDownloadUri',
      tags: ['identityGovernance.Actions'],
      summary: 'Invoke action generateDownloadUri',
      description:
        "Generates a URI for an accessReviewHistoryInstance object the **status** for which is `done`. Each URI can be used to retrieve the instance's review history data. Each URI is valid for 24 hours and can be retrieved by fetching the **downloadUri** property from the accessReviewHistoryInstance object.",
      successStatus: 201,
    })
    .input(
      v.object({
        'accessReviewHistoryDefinition-id': v.string(),
        'accessReviewHistoryInstance-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAppConsent = os
  .route({
    method: 'GET',
    path: '/identityGovernance/appConsent',
    tags: ['identityGovernance.appConsentApprovalRoute'],
    summary: 'Get appConsent from identityGovernance',
  })
  .input(
    v.object({
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'appConsentRequests'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'appConsentRequests'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceAppConsent = os
  .route({
    method: 'DELETE',
    path: '/identityGovernance/appConsent',
    tags: ['identityGovernance.appConsentApprovalRoute'],
    summary: 'Delete navigation property appConsent for identityGovernance',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityGovernanceAppConsent = os
  .route({
    method: 'PATCH',
    path: '/identityGovernance/appConsent',
    tags: ['identityGovernance.appConsentApprovalRoute'],
    summary: 'Update the navigation property appConsent in identityGovernance',
  })
  .input(MicrosoftGraphAppConsentApprovalRouteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAppConsentAppConsentRequests = os
  .route({
    method: 'GET',
    path: '/identityGovernance/appConsent/appConsentRequests',
    tags: ['identityGovernance.appConsentApprovalRoute'],
    summary: 'List appConsentRequests',
    description: 'Retrieve appConsentRequest objects and their properties.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['id', 'appDisplayName', 'appId', 'pendingScopes', 'userConsentRequests']),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'userConsentRequests'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceAppConsentAppConsentRequests = os
  .route({
    method: 'POST',
    path: '/identityGovernance/appConsent/appConsentRequests',
    tags: ['identityGovernance.appConsentApprovalRoute'],
    summary: 'Create new navigation property to appConsentRequests for identityGovernance',
    successStatus: 201,
  })
  .input(MicrosoftGraphAppConsentRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAppConsentAppConsentRequestsCount = os
  .route({
    method: 'GET',
    path: '/identityGovernance/appConsent/appConsentRequests/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAppConsentAppConsentRequestsMicrosoftGraphFilterByCurrentUserOnOn =
  os
    .route({
      method: 'GET',
      path: "/identityGovernance/appConsent/appConsentRequests/microsoft.graph.filterByCurrentUser(on='{on}')",
      tags: ['identityGovernance.Functions'],
      summary: 'Invoke function filterByCurrentUser',
    })
    .input(
      v.object({
        on: MicrosoftGraphConsentRequestFilterByCurrentUserOptionsSchema,
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist(['id', 'appDisplayName', 'appId', 'pendingScopes', 'userConsentRequests']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestId = os
  .route({
    method: 'GET',
    path: '/identityGovernance/appConsent/appConsentRequests/{appConsentRequest-id}',
    tags: ['identityGovernance.appConsentApprovalRoute'],
    summary: 'Get appConsentRequests from identityGovernance',
    description: 'A collection of userConsentRequest objects for a specific application.',
  })
  .input(
    v.object({
      'appConsentRequest-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['id', 'appDisplayName', 'appId', 'pendingScopes', 'userConsentRequests']),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'userConsentRequests'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestId = os
  .route({
    method: 'DELETE',
    path: '/identityGovernance/appConsent/appConsentRequests/{appConsentRequest-id}',
    tags: ['identityGovernance.appConsentApprovalRoute'],
    summary: 'Delete navigation property appConsentRequests for identityGovernance',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'appConsentRequest-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestId = os
  .route({
    method: 'PATCH',
    path: '/identityGovernance/appConsent/appConsentRequests/{appConsentRequest-id}',
    tags: ['identityGovernance.appConsentApprovalRoute'],
    summary: 'Update the navigation property appConsentRequests in identityGovernance',
  })
  .input(v.object({ 'appConsentRequest-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequests =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/appConsent/appConsentRequests/{appConsentRequest-id}/userConsentRequests',
      tags: ['identityGovernance.appConsentApprovalRoute'],
      summary: 'List userConsentRequests',
      description: 'Retrieve a collection of userConsentRequest objects and their properties.',
    })
    .input(
      v.object({
        'appConsentRequest-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'approval'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequests =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/appConsent/appConsentRequests/{appConsentRequest-id}/userConsentRequests',
      tags: ['identityGovernance.appConsentApprovalRoute'],
      summary: 'Create new navigation property to userConsentRequests for identityGovernance',
      successStatus: 201,
    })
    .input(v.object({ 'appConsentRequest-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsCount =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/appConsent/appConsentRequests/{appConsentRequest-id}/userConsentRequests/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'appConsentRequest-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsMicrosoftGraphFilterByCurrentUserOnOn =
  os
    .route({
      method: 'GET',
      path: "/identityGovernance/appConsent/appConsentRequests/{appConsentRequest-id}/userConsentRequests/microsoft.graph.filterByCurrentUser(on='{on}')",
      tags: ['identityGovernance.Functions'],
      summary: 'Invoke function filterByCurrentUser',
    })
    .input(
      v.object({
        'appConsentRequest-id': v.string(),
        on: MicrosoftGraphConsentRequestFilterByCurrentUserOptionsSchema,
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestId =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/appConsent/appConsentRequests/{appConsentRequest-id}/userConsentRequests/{userConsentRequest-id}',
      tags: ['identityGovernance.appConsentApprovalRoute'],
      summary: 'Get userConsentRequests from identityGovernance',
      description: 'A list of pending user consent requests. Supports $filter (eq).',
    })
    .input(
      v.object({
        'appConsentRequest-id': v.string(),
        'userConsentRequest-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'approval'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestId =
  os
    .route({
      method: 'DELETE',
      path: '/identityGovernance/appConsent/appConsentRequests/{appConsentRequest-id}/userConsentRequests/{userConsentRequest-id}',
      tags: ['identityGovernance.appConsentApprovalRoute'],
      summary: 'Delete navigation property userConsentRequests for identityGovernance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'appConsentRequest-id': v.string(), 'userConsentRequest-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestId =
  os
    .route({
      method: 'PATCH',
      path: '/identityGovernance/appConsent/appConsentRequests/{appConsentRequest-id}/userConsentRequests/{userConsentRequest-id}',
      tags: ['identityGovernance.appConsentApprovalRoute'],
      summary: 'Update the navigation property userConsentRequests in identityGovernance',
    })
    .input(v.object({ 'appConsentRequest-id': v.string(), 'userConsentRequest-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApproval =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/appConsent/appConsentRequests/{appConsentRequest-id}/userConsentRequests/{userConsentRequest-id}/approval',
      tags: ['identityGovernance.appConsentApprovalRoute'],
      summary: 'Get approval from identityGovernance',
      description: 'Approval decisions associated with a request.',
    })
    .input(
      v.object({
        'appConsentRequest-id': v.string(),
        'userConsentRequest-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'stages'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'stages'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApproval =
  os
    .route({
      method: 'DELETE',
      path: '/identityGovernance/appConsent/appConsentRequests/{appConsentRequest-id}/userConsentRequests/{userConsentRequest-id}/approval',
      tags: ['identityGovernance.appConsentApprovalRoute'],
      summary: 'Delete navigation property approval for identityGovernance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'appConsentRequest-id': v.string(), 'userConsentRequest-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApproval =
  os
    .route({
      method: 'PATCH',
      path: '/identityGovernance/appConsent/appConsentRequests/{appConsentRequest-id}/userConsentRequests/{userConsentRequest-id}/approval',
      tags: ['identityGovernance.appConsentApprovalRoute'],
      summary: 'Update the navigation property approval in identityGovernance',
    })
    .input(v.object({ 'appConsentRequest-id': v.string(), 'userConsentRequest-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApprovalStages =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/appConsent/appConsentRequests/{appConsentRequest-id}/userConsentRequests/{userConsentRequest-id}/approval/stages',
      tags: ['identityGovernance.appConsentApprovalRoute'],
      summary: 'List approval stages',
      description:
        'In Azure AD entitlement management, list the approvalStage objects associated with an approval object. This call can be made by an approver, providing the identifier of the access package assignment request.',
    })
    .input(
      v.object({
        'appConsentRequest-id': v.string(),
        'userConsentRequest-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApprovalStages =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/appConsent/appConsentRequests/{appConsentRequest-id}/userConsentRequests/{userConsentRequest-id}/approval/stages',
      tags: ['identityGovernance.appConsentApprovalRoute'],
      summary: 'Create new navigation property to stages for identityGovernance',
      successStatus: 201,
    })
    .input(v.object({ 'appConsentRequest-id': v.string(), 'userConsentRequest-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApprovalStagesCount =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/appConsent/appConsentRequests/{appConsentRequest-id}/userConsentRequests/{userConsentRequest-id}/approval/stages/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'appConsentRequest-id': v.string(),
        'userConsentRequest-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApprovalStagesApprovalStageId =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/appConsent/appConsentRequests/{appConsentRequest-id}/userConsentRequests/{userConsentRequest-id}/approval/stages/{approvalStage-id}',
      tags: ['identityGovernance.appConsentApprovalRoute'],
      summary: 'Get stages from identityGovernance',
      description: 'A collection of stages in the approval decision.',
    })
    .input(
      v.object({
        'appConsentRequest-id': v.string(),
        'userConsentRequest-id': v.string(),
        'approvalStage-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApprovalStagesApprovalStageId =
  os
    .route({
      method: 'DELETE',
      path: '/identityGovernance/appConsent/appConsentRequests/{appConsentRequest-id}/userConsentRequests/{userConsentRequest-id}/approval/stages/{approvalStage-id}',
      tags: ['identityGovernance.appConsentApprovalRoute'],
      summary: 'Delete navigation property stages for identityGovernance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'appConsentRequest-id': v.string(),
        'userConsentRequest-id': v.string(),
        'approvalStage-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApprovalStagesApprovalStageId =
  os
    .route({
      method: 'PATCH',
      path: '/identityGovernance/appConsent/appConsentRequests/{appConsentRequest-id}/userConsentRequests/{userConsentRequest-id}/approval/stages/{approvalStage-id}',
      tags: ['identityGovernance.appConsentApprovalRoute'],
      summary: 'Update the navigation property stages in identityGovernance',
    })
    .input(
      v.object({
        'appConsentRequest-id': v.string(),
        'userConsentRequest-id': v.string(),
        'approvalStage-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagement = os
  .route({
    method: 'GET',
    path: '/identityGovernance/entitlementManagement',
    tags: ['identityGovernance.entitlementManagement'],
    summary: 'Get entitlementManagement from identityGovernance',
  })
  .input(
    v.object({
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceEntitlementManagement = os
  .route({
    method: 'DELETE',
    path: '/identityGovernance/entitlementManagement',
    tags: ['identityGovernance.entitlementManagement'],
    summary: 'Delete navigation property entitlementManagement for identityGovernance',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityGovernanceEntitlementManagement = os
  .route({
    method: 'PATCH',
    path: '/identityGovernance/entitlementManagement',
    tags: ['identityGovernance.entitlementManagement'],
    summary: 'Update the navigation property entitlementManagement in identityGovernance',
  })
  .input(MicrosoftGraphEntitlementManagementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovals = os
  .route({
    method: 'GET',
    path: '/identityGovernance/entitlementManagement/accessPackageAssignmentApprovals',
    tags: ['identityGovernance.entitlementManagement'],
    summary: 'Get accessPackageAssignmentApprovals from identityGovernance',
    description:
      'Approval stages for decisions associated with access package assignment requests.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'stages'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'stages'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovals = os
  .route({
    method: 'POST',
    path: '/identityGovernance/entitlementManagement/accessPackageAssignmentApprovals',
    tags: ['identityGovernance.entitlementManagement'],
    summary:
      'Create new navigation property to accessPackageAssignmentApprovals for identityGovernance',
    successStatus: 201,
  })
  .input(MicrosoftGraphApprovalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsCount = os
  .route({
    method: 'GET',
    path: '/identityGovernance/entitlementManagement/accessPackageAssignmentApprovals/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsMicrosoftGraphFilterByCurrentUserOnOn =
  os
    .route({
      method: 'GET',
      path: "/identityGovernance/entitlementManagement/accessPackageAssignmentApprovals/microsoft.graph.filterByCurrentUser(on='{on}')",
      tags: ['identityGovernance.Functions'],
      summary: 'Invoke function filterByCurrentUser',
    })
    .input(
      v.object({
        on: MicrosoftGraphApprovalFilterByCurrentUserOptionsSchema,
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'stages'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'id desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalId =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/accessPackageAssignmentApprovals/{approval-id}',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Get accessPackageAssignmentApprovals from identityGovernance',
      description:
        'Approval stages for decisions associated with access package assignment requests.',
    })
    .input(
      v.object({
        'approval-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'stages'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'stages'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalId =
  os
    .route({
      method: 'DELETE',
      path: '/identityGovernance/entitlementManagement/accessPackageAssignmentApprovals/{approval-id}',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Delete navigation property accessPackageAssignmentApprovals for identityGovernance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'approval-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalId =
  os
    .route({
      method: 'PATCH',
      path: '/identityGovernance/entitlementManagement/accessPackageAssignmentApprovals/{approval-id}',
      tags: ['identityGovernance.entitlementManagement'],
      summary:
        'Update the navigation property accessPackageAssignmentApprovals in identityGovernance',
    })
    .input(v.object({ 'approval-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalIdStages =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/accessPackageAssignmentApprovals/{approval-id}/stages',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'List approval stages',
      description:
        'In Azure AD entitlement management, list the approvalStage objects associated with an approval object. This call can be made by an approver, providing the identifier of the access package assignment request.',
    })
    .input(
      v.object({
        'approval-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalIdStages =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/entitlementManagement/accessPackageAssignmentApprovals/{approval-id}/stages',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Create new navigation property to stages for identityGovernance',
      successStatus: 201,
    })
    .input(v.object({ 'approval-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalIdStagesCount =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/accessPackageAssignmentApprovals/{approval-id}/stages/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'approval-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalIdStagesApprovalStageId =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/accessPackageAssignmentApprovals/{approval-id}/stages/{approvalStage-id}',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Get stages from identityGovernance',
      description: 'A collection of stages in the approval decision.',
    })
    .input(
      v.object({
        'approval-id': v.string(),
        'approvalStage-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalIdStagesApprovalStageId =
  os
    .route({
      method: 'DELETE',
      path: '/identityGovernance/entitlementManagement/accessPackageAssignmentApprovals/{approval-id}/stages/{approvalStage-id}',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Delete navigation property stages for identityGovernance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'approval-id': v.string(), 'approvalStage-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalIdStagesApprovalStageId =
  os
    .route({
      method: 'PATCH',
      path: '/identityGovernance/entitlementManagement/accessPackageAssignmentApprovals/{approval-id}/stages/{approvalStage-id}',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Update the navigation property stages in identityGovernance',
    })
    .input(v.object({ 'approval-id': v.string(), 'approvalStage-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAccessPackages = os
  .route({
    method: 'GET',
    path: '/identityGovernance/entitlementManagement/accessPackages',
    tags: ['identityGovernance.entitlementManagement'],
    summary: 'List accessPackages',
    description:
      'Retrieve a list of accessPackage objects.  The resulting list includes all the access packages that the caller has access to read, across all catalogs.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceEntitlementManagementAccessPackages = os
  .route({
    method: 'POST',
    path: '/identityGovernance/entitlementManagement/accessPackages',
    tags: ['identityGovernance.entitlementManagement'],
    summary: 'Create accessPackage',
    description:
      'Create a new accessPackage object. The access package will be added to an existing accessPackageCatalog.',
    successStatus: 201,
  })
  .input(MicrosoftGraphAccessPackageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAccessPackagesCount = os
  .route({
    method: 'GET',
    path: '/identityGovernance/entitlementManagement/accessPackages/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAccessPackagesMicrosoftGraphFilterByCurrentUserOnOn =
  os
    .route({
      method: 'GET',
      path: "/identityGovernance/entitlementManagement/accessPackages/microsoft.graph.filterByCurrentUser(on='{on}')",
      tags: ['identityGovernance.Functions'],
      summary: 'Invoke function filterByCurrentUser',
    })
    .input(
      v.object({
        on: MicrosoftGraphAccessPackageFilterByCurrentUserOptionsSchema,
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageId = os
  .route({
    method: 'GET',
    path: '/identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}',
    tags: ['identityGovernance.entitlementManagement'],
    summary: 'Get accessPackages from identityGovernance',
    description:
      'Access packages define the collection of resource roles and the policies for which subjects can request or be assigned access to those resources.',
  })
  .input(
    v.object({
      'accessPackage-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageId = os
  .route({
    method: 'DELETE',
    path: '/identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}',
    tags: ['identityGovernance.entitlementManagement'],
    summary: 'Delete navigation property accessPackages for identityGovernance',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'accessPackage-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageId = os
  .route({
    method: 'PATCH',
    path: '/identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}',
    tags: ['identityGovernance.entitlementManagement'],
    summary: 'Update the navigation property accessPackages in identityGovernance',
  })
  .input(v.object({ 'accessPackage-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAccessPackagesIncompatibleWith =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/accessPackagesIncompatibleWith',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'List accessPackagesIncompatibleWith',
      description:
        'Retrieve a list of the accessPackage objects that have marked a specified accessPackage as incompatible.',
    })
    .input(
      v.object({
        'accessPackage-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAccessPackagesIncompatibleWithCount =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/accessPackagesIncompatibleWith/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'accessPackage-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAccessPackagesIncompatibleWithAccessPackageId1 =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/accessPackagesIncompatibleWith/{accessPackage-id1}',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Get accessPackagesIncompatibleWith from identityGovernance',
      description: 'The access packages that are incompatible with this package. Read-only.',
    })
    .input(
      v.object({
        'accessPackage-id': v.string(),
        'accessPackage-id1': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPolicies =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/assignmentPolicies',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Get assignmentPolicies from identityGovernance',
    })
    .input(
      v.object({
        'accessPackage-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'accessPackage', 'catalog', 'questions'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPolicies =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/assignmentPolicies',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Create new navigation property to assignmentPolicies for identityGovernance',
      successStatus: 201,
    })
    .input(v.object({ 'accessPackage-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesCount =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/assignmentPolicies/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'accessPackage-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyId =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Get assignmentPolicies from identityGovernance',
    })
    .input(
      v.object({
        'accessPackage-id': v.string(),
        'accessPackageAssignmentPolicy-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'accessPackage', 'catalog', 'questions'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyId =
  os
    .route({
      method: 'DELETE',
      path: '/identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Delete navigation property assignmentPolicies for identityGovernance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({ 'accessPackage-id': v.string(), 'accessPackageAssignmentPolicy-id': v.string() }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyId =
  os
    .route({
      method: 'PATCH',
      path: '/identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Update the navigation property assignmentPolicies in identityGovernance',
    })
    .input(
      v.object({ 'accessPackage-id': v.string(), 'accessPackageAssignmentPolicy-id': v.string() }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdAccessPackage =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}/accessPackage',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Get accessPackage from identityGovernance',
      description: 'Access package containing this policy. Read-only.',
    })
    .input(
      v.object({
        'accessPackage-id': v.string(),
        'accessPackageAssignmentPolicy-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdCatalog =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}/catalog',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Get catalog from identityGovernance',
      description: 'Catalog of the access package containing this policy. Read-only.',
    })
    .input(
      v.object({
        'accessPackage-id': v.string(),
        'accessPackageAssignmentPolicy-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'accessPackages'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestions =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}/questions',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Get questions from identityGovernance',
    })
    .input(
      v.object({
        'accessPackage-id': v.string(),
        'accessPackageAssignmentPolicy-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestions =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}/questions',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Create new navigation property to questions for identityGovernance',
      successStatus: 201,
    })
    .input(
      v.object({ 'accessPackage-id': v.string(), 'accessPackageAssignmentPolicy-id': v.string() }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsCount =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}/questions/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'accessPackage-id': v.string(),
        'accessPackageAssignmentPolicy-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}/questions/{accessPackageQuestion-id}',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Get questions from identityGovernance',
    })
    .input(
      v.object({
        'accessPackage-id': v.string(),
        'accessPackageAssignmentPolicy-id': v.string(),
        'accessPackageQuestion-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId =
  os
    .route({
      method: 'DELETE',
      path: '/identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}/questions/{accessPackageQuestion-id}',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Delete navigation property questions for identityGovernance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'accessPackage-id': v.string(),
        'accessPackageAssignmentPolicy-id': v.string(),
        'accessPackageQuestion-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId =
  os
    .route({
      method: 'PATCH',
      path: '/identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}/questions/{accessPackageQuestion-id}',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Update the navigation property questions in identityGovernance',
    })
    .input(
      v.object({
        'accessPackage-id': v.string(),
        'accessPackageAssignmentPolicy-id': v.string(),
        'accessPackageQuestion-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdCatalog = os
  .route({
    method: 'GET',
    path: '/identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/catalog',
    tags: ['identityGovernance.entitlementManagement'],
    summary: 'Get catalog from identityGovernance',
  })
  .input(
    v.object({
      'accessPackage-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'accessPackages'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleAccessPackages =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/incompatibleAccessPackages',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'List incompatibleAccessPackages',
      description:
        'Retrieve a list of the accessPackage objects that have been marked as incompatible on an accessPackage.  ',
    })
    .input(
      v.object({
        'accessPackage-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleAccessPackagesCount =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/incompatibleAccessPackages/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'accessPackage-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleAccessPackagesRef =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/incompatibleAccessPackages/$ref',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'List incompatibleAccessPackages',
      description:
        'Retrieve a list of the accessPackage objects that have been marked as incompatible on an accessPackage.  ',
    })
    .input(
      v.object({
        'accessPackage-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleAccessPackagesRef =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/incompatibleAccessPackages/$ref',
      tags: ['identityGovernance.entitlementManagement'],
      summary:
        'Create new navigation property ref to incompatibleAccessPackages for identityGovernance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'accessPackage-id': v.string(), '@odata.id': v.optional(v.string()) }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleAccessPackagesAccessPackageId1Ref =
  os
    .route({
      method: 'DELETE',
      path: '/identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/incompatibleAccessPackages/{accessPackage-id1}/$ref',
      tags: ['identityGovernance.entitlementManagement'],
      summary:
        'Delete ref of navigation property incompatibleAccessPackages for identityGovernance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'accessPackage-id': v.string(),
        'accessPackage-id1': v.string(),
        '@id': v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleGroups =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/incompatibleGroups',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'List incompatibleGroups',
      description:
        'Retrieve a list of the group objects that have been marked as incompatible on an accessPackage.  ',
    })
    .input(
      v.object({
        'accessPackage-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleGroupsCount =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/incompatibleGroups/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'accessPackage-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleGroupsRef =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/incompatibleGroups/$ref',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'List incompatibleGroups',
      description:
        'Retrieve a list of the group objects that have been marked as incompatible on an accessPackage.  ',
    })
    .input(
      v.object({
        'accessPackage-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleGroupsRef =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/incompatibleGroups/$ref',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Create new navigation property ref to incompatibleGroups for identityGovernance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'accessPackage-id': v.string(), '@odata.id': v.optional(v.string()) }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleGroupsGroupIdRef =
  os
    .route({
      method: 'DELETE',
      path: '/identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/incompatibleGroups/{group-id}/$ref',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Delete ref of navigation property incompatibleGroups for identityGovernance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'accessPackage-id': v.string(),
        'group-id': v.string(),
        '@id': v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdMicrosoftGraphGetApplicablePolicyRequirements =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/microsoft.graph.getApplicablePolicyRequirements',
      tags: ['identityGovernance.Actions'],
      summary: 'Invoke action getApplicablePolicyRequirements',
      description:
        'In Azure AD entitlement management, this action retrieves a list of accessPackageAssignmentRequestRequirements objects that the currently signed-in user can use to create an accessPackageAssignmentRequest.  Each requirement object corresponds to an access package assignment policy that the currently signed-in user is allowed to request an assignment for.',
      successStatus: 201,
    })
    .input(v.object({ 'accessPackage-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAssignmentPolicies = os
  .route({
    method: 'GET',
    path: '/identityGovernance/entitlementManagement/assignmentPolicies',
    tags: ['identityGovernance.entitlementManagement'],
    summary: 'List assignmentPolicies',
    description:
      'In Azure AD entitlement management, retrieve a list of accessPackageAssignmentPolicy objects. If the delegated user is in a directory role, the resulting list includes all the assignment policies that the caller has access to read, across all catalogs and access packages. If the delegated user is an access package manager or catalog owner, they should instead retrieve the policies for the access packages they can read with list accessPackages by including `$expand=accessPackageAssignmentPolicies` as a query parameter.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'accessPackage', 'catalog', 'questions'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceEntitlementManagementAssignmentPolicies = os
  .route({
    method: 'POST',
    path: '/identityGovernance/entitlementManagement/assignmentPolicies',
    tags: ['identityGovernance.entitlementManagement'],
    summary: 'Create assignmentPolicies',
    description:
      'In Azure AD entitlement management, create a new accessPackageAssignmentPolicy object.  The request will include a reference to the accessPackage that will contain this policy, which must already exist.',
    successStatus: 201,
  })
  .input(MicrosoftGraphAccessPackageAssignmentPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAssignmentPoliciesCount = os
  .route({
    method: 'GET',
    path: '/identityGovernance/entitlementManagement/assignmentPolicies/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyId =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/assignmentPolicies/{accessPackageAssignmentPolicy-id}',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Get assignmentPolicies from identityGovernance',
      description:
        'Access package assignment policies govern which subjects can request or be assigned an access package via an access package assignment.',
    })
    .input(
      v.object({
        'accessPackageAssignmentPolicy-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'accessPackage', 'catalog', 'questions'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyId =
  os
    .route({
      method: 'PUT',
      path: '/identityGovernance/entitlementManagement/assignmentPolicies/{accessPackageAssignmentPolicy-id}',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Update the navigation property assignmentPolicies in identityGovernance',
    })
    .input(v.object({ 'accessPackageAssignmentPolicy-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyId =
  os
    .route({
      method: 'DELETE',
      path: '/identityGovernance/entitlementManagement/assignmentPolicies/{accessPackageAssignmentPolicy-id}',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Delete navigation property assignmentPolicies for identityGovernance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'accessPackageAssignmentPolicy-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyIdAccessPackage =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/assignmentPolicies/{accessPackageAssignmentPolicy-id}/accessPackage',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Get accessPackage from identityGovernance',
      description: 'Access package containing this policy. Read-only.',
    })
    .input(
      v.object({
        'accessPackageAssignmentPolicy-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyIdCatalog =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/assignmentPolicies/{accessPackageAssignmentPolicy-id}/catalog',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Get catalog from identityGovernance',
      description: 'Catalog of the access package containing this policy. Read-only.',
    })
    .input(
      v.object({
        'accessPackageAssignmentPolicy-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'accessPackages'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestions =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/assignmentPolicies/{accessPackageAssignmentPolicy-id}/questions',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Get questions from identityGovernance',
    })
    .input(
      v.object({
        'accessPackageAssignmentPolicy-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestions =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/entitlementManagement/assignmentPolicies/{accessPackageAssignmentPolicy-id}/questions',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Create new navigation property to questions for identityGovernance',
      successStatus: 201,
    })
    .input(v.object({ 'accessPackageAssignmentPolicy-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsCount =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/assignmentPolicies/{accessPackageAssignmentPolicy-id}/questions/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'accessPackageAssignmentPolicy-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/assignmentPolicies/{accessPackageAssignmentPolicy-id}/questions/{accessPackageQuestion-id}',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Get questions from identityGovernance',
    })
    .input(
      v.object({
        'accessPackageAssignmentPolicy-id': v.string(),
        'accessPackageQuestion-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId =
  os
    .route({
      method: 'DELETE',
      path: '/identityGovernance/entitlementManagement/assignmentPolicies/{accessPackageAssignmentPolicy-id}/questions/{accessPackageQuestion-id}',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Delete navigation property questions for identityGovernance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'accessPackageAssignmentPolicy-id': v.string(),
        'accessPackageQuestion-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId =
  os
    .route({
      method: 'PATCH',
      path: '/identityGovernance/entitlementManagement/assignmentPolicies/{accessPackageAssignmentPolicy-id}/questions/{accessPackageQuestion-id}',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Update the navigation property questions in identityGovernance',
    })
    .input(
      v.object({
        'accessPackageAssignmentPolicy-id': v.string(),
        'accessPackageQuestion-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAssignmentRequests = os
  .route({
    method: 'GET',
    path: '/identityGovernance/entitlementManagement/assignmentRequests',
    tags: ['identityGovernance.entitlementManagement'],
    summary: 'List assignmentRequests',
    description:
      'In Azure AD entitlement management, retrieve a list of accessPackageAssignmentRequest objects.  The resulting list includes all the assignment requests, current and well as expired, that the caller has access to read, across all catalogs and access packages.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'accessPackage', 'assignment', 'requestor'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceEntitlementManagementAssignmentRequests = os
  .route({
    method: 'POST',
    path: '/identityGovernance/entitlementManagement/assignmentRequests',
    tags: ['identityGovernance.entitlementManagement'],
    summary: 'Create accessPackageAssignmentRequest',
    description:
      'In Azure AD Entitlement Management, create a new accessPackageAssignmentRequest object.  This operation is used to assign a user to an access package, update the assignment, or to remove an access package assignment.',
    successStatus: 201,
  })
  .input(MicrosoftGraphAccessPackageAssignmentRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAssignmentRequestsCount = os
  .route({
    method: 'GET',
    path: '/identityGovernance/entitlementManagement/assignmentRequests/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAssignmentRequestsMicrosoftGraphFilterByCurrentUserOnOn =
  os
    .route({
      method: 'GET',
      path: "/identityGovernance/entitlementManagement/assignmentRequests/microsoft.graph.filterByCurrentUser(on='{on}')",
      tags: ['identityGovernance.Functions'],
      summary: 'Invoke function filterByCurrentUser',
    })
    .input(
      v.object({
        on: MicrosoftGraphAccessPackageAssignmentRequestFilterByCurrentUserOptionsSchema,
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAssignmentRequestsAccessPackageAssignmentRequestId =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/assignmentRequests/{accessPackageAssignmentRequest-id}',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Get assignmentRequests from identityGovernance',
      description: 'Access package assignment requests created by or on behalf of a subject.',
    })
    .input(
      v.object({
        'accessPackageAssignmentRequest-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'accessPackage', 'assignment', 'requestor'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceEntitlementManagementAssignmentRequestsAccessPackageAssignmentRequestId =
  os
    .route({
      method: 'DELETE',
      path: '/identityGovernance/entitlementManagement/assignmentRequests/{accessPackageAssignmentRequest-id}',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Delete navigation property assignmentRequests for identityGovernance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'accessPackageAssignmentRequest-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityGovernanceEntitlementManagementAssignmentRequestsAccessPackageAssignmentRequestId =
  os
    .route({
      method: 'PATCH',
      path: '/identityGovernance/entitlementManagement/assignmentRequests/{accessPackageAssignmentRequest-id}',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Update the navigation property assignmentRequests in identityGovernance',
    })
    .input(v.object({ 'accessPackageAssignmentRequest-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAssignmentRequestsAccessPackageAssignmentRequestIdAccessPackage =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/assignmentRequests/{accessPackageAssignmentRequest-id}/accessPackage',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Get accessPackage from identityGovernance',
      description:
        'The access package associated with the accessPackageAssignmentRequest. An access package defines the collections of resource roles and the policies for how one or more users can get access to those resources. Read-only. Nullable.  Supports $expand.',
    })
    .input(
      v.object({
        'accessPackageAssignmentRequest-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAssignmentRequestsAccessPackageAssignmentRequestIdAssignment =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/assignmentRequests/{accessPackageAssignmentRequest-id}/assignment',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Get assignment from identityGovernance',
      description:
        'For a requestType of userAdd or adminAdd, this is an access package assignment requested to be created.  For a requestType of userRemove, adminRemove or systemRemove, this has the id property of an existing assignment to be removed.   Supports $expand.',
    })
    .input(
      v.object({
        'accessPackageAssignmentRequest-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'accessPackage', 'assignmentPolicy', 'target'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceEntitlementManagementAssignmentRequestsAccessPackageAssignmentRequestIdMicrosoftGraphCancel =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/entitlementManagement/assignmentRequests/{accessPackageAssignmentRequest-id}/microsoft.graph.cancel',
      tags: ['identityGovernance.Actions'],
      summary: 'Invoke action cancel',
      description:
        'In Azure AD Entitlement Management, cancel accessPackageAssignmentRequest objects that are in a cancellable state: `accepted`, `pendingApproval`, `pendingNotBefore`, `pendingApprovalEscalated`.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'accessPackageAssignmentRequest-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceEntitlementManagementAssignmentRequestsAccessPackageAssignmentRequestIdMicrosoftGraphReprocess =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/entitlementManagement/assignmentRequests/{accessPackageAssignmentRequest-id}/microsoft.graph.reprocess',
      tags: ['identityGovernance.Actions'],
      summary: 'Invoke action reprocess',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'accessPackageAssignmentRequest-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAssignmentRequestsAccessPackageAssignmentRequestIdRequestor =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/assignmentRequests/{accessPackageAssignmentRequest-id}/requestor',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Get requestor from identityGovernance',
      description:
        'The subject who requested or, if a direct assignment, was assigned. Read-only. Nullable. Supports $expand.',
    })
    .input(
      v.object({
        'accessPackageAssignmentRequest-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'connectedOrganization'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAssignments = os
  .route({
    method: 'GET',
    path: '/identityGovernance/entitlementManagement/assignments',
    tags: ['identityGovernance.entitlementManagement'],
    summary: 'List assignments',
    description:
      "In Azure AD entitlement management, retrieve a list of accessPackageAssignment objects. For directory-wide administrators, the resulting list includes all the assignments, current and well as expired, that the caller has access to read, across all catalogs and access packages.  If the caller is on behalf of a delegated user who is assigned only to catalog-specific delegated administrative roles, the request must supply a filter to indicate a specific access package, such as: `$filter=accessPackage/id eq 'a914b616-e04e-476b-aa37-91038f0b165b'`.",
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'accessPackage', 'assignmentPolicy', 'target'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceEntitlementManagementAssignments = os
  .route({
    method: 'POST',
    path: '/identityGovernance/entitlementManagement/assignments',
    tags: ['identityGovernance.entitlementManagement'],
    summary: 'Create new navigation property to assignments for identityGovernance',
    successStatus: 201,
  })
  .input(MicrosoftGraphAccessPackageAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAssignmentsCount = os
  .route({
    method: 'GET',
    path: '/identityGovernance/entitlementManagement/assignments/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAssignmentsMicrosoftGraphAdditionalAccess =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/assignments/microsoft.graph.additionalAccess()',
      tags: ['identityGovernance.Functions'],
      summary: 'Invoke function additionalAccess',
    })
    .input(
      v.object({
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAssignmentsMicrosoftGraphAdditionalAccessAccessPackageIdAccessPackageIdIncompatibleAccessPackageIdIncompatibleAccessPackageId =
  os
    .route({
      method: 'GET',
      path: "/identityGovernance/entitlementManagement/assignments/microsoft.graph.additionalAccess(accessPackageId='{accessPackageId}',incompatibleAccessPackageId='{incompatibleAccessPackageId}')",
      tags: ['identityGovernance.Functions'],
      summary: 'Invoke function additionalAccess',
    })
    .input(
      v.object({
        accessPackageId: v.nullable(v.string()),
        incompatibleAccessPackageId: v.nullable(v.string()),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAssignmentsMicrosoftGraphFilterByCurrentUserOnOn =
  os
    .route({
      method: 'GET',
      path: "/identityGovernance/entitlementManagement/assignments/microsoft.graph.filterByCurrentUser(on='{on}')",
      tags: ['identityGovernance.Functions'],
      summary: 'Invoke function filterByCurrentUser',
    })
    .input(
      v.object({
        on: MicrosoftGraphAccessPackageAssignmentFilterByCurrentUserOptionsSchema,
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAssignmentsAccessPackageAssignmentId = os
  .route({
    method: 'GET',
    path: '/identityGovernance/entitlementManagement/assignments/{accessPackageAssignment-id}',
    tags: ['identityGovernance.entitlementManagement'],
    summary: 'Get assignments from identityGovernance',
    description: 'The assignment of an access package to a subject for a period of time.',
  })
  .input(
    v.object({
      'accessPackageAssignment-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'accessPackage', 'assignmentPolicy', 'target'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceEntitlementManagementAssignmentsAccessPackageAssignmentId = os
  .route({
    method: 'DELETE',
    path: '/identityGovernance/entitlementManagement/assignments/{accessPackageAssignment-id}',
    tags: ['identityGovernance.entitlementManagement'],
    summary: 'Delete navigation property assignments for identityGovernance',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'accessPackageAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityGovernanceEntitlementManagementAssignmentsAccessPackageAssignmentId = os
  .route({
    method: 'PATCH',
    path: '/identityGovernance/entitlementManagement/assignments/{accessPackageAssignment-id}',
    tags: ['identityGovernance.entitlementManagement'],
    summary: 'Update the navigation property assignments in identityGovernance',
  })
  .input(v.object({ 'accessPackageAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAssignmentsAccessPackageAssignmentIdAccessPackage =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/assignments/{accessPackageAssignment-id}/accessPackage',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Get accessPackage from identityGovernance',
      description:
        'Read-only. Nullable. Supports $filter (eq) on the id property and $expand query parameters.',
    })
    .input(
      v.object({
        'accessPackageAssignment-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAssignmentsAccessPackageAssignmentIdAssignmentPolicy =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/assignments/{accessPackageAssignment-id}/assignmentPolicy',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Get assignmentPolicy from identityGovernance',
      description:
        'Read-only. Supports $filter (eq) on the id property and $expand query parameters.',
    })
    .input(
      v.object({
        'accessPackageAssignment-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'accessPackage', 'catalog', 'questions'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceEntitlementManagementAssignmentsAccessPackageAssignmentIdMicrosoftGraphReprocess =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/entitlementManagement/assignments/{accessPackageAssignment-id}/microsoft.graph.reprocess',
      tags: ['identityGovernance.Actions'],
      summary: 'Invoke action reprocess',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'accessPackageAssignment-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementAssignmentsAccessPackageAssignmentIdTarget =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/assignments/{accessPackageAssignment-id}/target',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Get target from identityGovernance',
      description:
        'The subject of the access package assignment. Read-only. Nullable. Supports $expand. Supports $filter (eq) on objectId.',
    })
    .input(
      v.object({
        'accessPackageAssignment-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'connectedOrganization'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementCatalogs = os
  .route({
    method: 'GET',
    path: '/identityGovernance/entitlementManagement/catalogs',
    tags: ['identityGovernance.entitlementManagement'],
    summary: 'List catalogs',
    description: 'Retrieve a list of accessPackageCatalog objects.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'accessPackages'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceEntitlementManagementCatalogs = os
  .route({
    method: 'POST',
    path: '/identityGovernance/entitlementManagement/catalogs',
    tags: ['identityGovernance.entitlementManagement'],
    summary: 'Create accessPackageCatalog',
    description: 'Create a new accessPackageCatalog object.',
    successStatus: 201,
  })
  .input(MicrosoftGraphAccessPackageCatalogSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementCatalogsCount = os
  .route({
    method: 'GET',
    path: '/identityGovernance/entitlementManagement/catalogs/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogId = os
  .route({
    method: 'GET',
    path: '/identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}',
    tags: ['identityGovernance.entitlementManagement'],
    summary: 'Get catalogs from identityGovernance',
    description: 'A container for access packages.',
  })
  .input(
    v.object({
      'accessPackageCatalog-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'accessPackages'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogId = os
  .route({
    method: 'DELETE',
    path: '/identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}',
    tags: ['identityGovernance.entitlementManagement'],
    summary: 'Delete navigation property catalogs for identityGovernance',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'accessPackageCatalog-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogId = os
  .route({
    method: 'PATCH',
    path: '/identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}',
    tags: ['identityGovernance.entitlementManagement'],
    summary: 'Update the navigation property catalogs in identityGovernance',
  })
  .input(v.object({ 'accessPackageCatalog-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackages =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Get accessPackages from identityGovernance',
      description: 'The access packages in this catalog. Read-only. Nullable.',
    })
    .input(
      v.object({
        'accessPackageCatalog-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackages =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Create new navigation property to accessPackages for identityGovernance',
      successStatus: 201,
    })
    .input(v.object({ 'accessPackageCatalog-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesCount =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'accessPackageCatalog-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesMicrosoftGraphFilterByCurrentUserOnOn =
  os
    .route({
      method: 'GET',
      path: "/identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/microsoft.graph.filterByCurrentUser(on='{on}')",
      tags: ['identityGovernance.Functions'],
      summary: 'Invoke function filterByCurrentUser',
    })
    .input(
      v.object({
        'accessPackageCatalog-id': v.string(),
        on: MicrosoftGraphAccessPackageFilterByCurrentUserOptionsSchema,
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageId =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Get accessPackages from identityGovernance',
      description: 'The access packages in this catalog. Read-only. Nullable.',
    })
    .input(
      v.object({
        'accessPackageCatalog-id': v.string(),
        'accessPackage-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageId =
  os
    .route({
      method: 'DELETE',
      path: '/identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Delete navigation property accessPackages for identityGovernance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'accessPackageCatalog-id': v.string(), 'accessPackage-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageId =
  os
    .route({
      method: 'PATCH',
      path: '/identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Update the navigation property accessPackages in identityGovernance',
    })
    .input(v.object({ 'accessPackageCatalog-id': v.string(), 'accessPackage-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAccessPackagesIncompatibleWith =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/accessPackagesIncompatibleWith',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'List accessPackagesIncompatibleWith',
      description:
        'Retrieve a list of the accessPackage objects that have marked a specified accessPackage as incompatible.',
    })
    .input(
      v.object({
        'accessPackageCatalog-id': v.string(),
        'accessPackage-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAccessPackagesIncompatibleWithCount =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/accessPackagesIncompatibleWith/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'accessPackageCatalog-id': v.string(),
        'accessPackage-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAccessPackagesIncompatibleWithAccessPackageId1 =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/accessPackagesIncompatibleWith/{accessPackage-id1}',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Get accessPackagesIncompatibleWith from identityGovernance',
      description: 'The access packages that are incompatible with this package. Read-only.',
    })
    .input(
      v.object({
        'accessPackageCatalog-id': v.string(),
        'accessPackage-id': v.string(),
        'accessPackage-id1': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPolicies =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/assignmentPolicies',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Get assignmentPolicies from identityGovernance',
    })
    .input(
      v.object({
        'accessPackageCatalog-id': v.string(),
        'accessPackage-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'accessPackage', 'catalog', 'questions'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPolicies =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/assignmentPolicies',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Create new navigation property to assignmentPolicies for identityGovernance',
      successStatus: 201,
    })
    .input(v.object({ 'accessPackageCatalog-id': v.string(), 'accessPackage-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesCount =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/assignmentPolicies/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'accessPackageCatalog-id': v.string(),
        'accessPackage-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyId =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Get assignmentPolicies from identityGovernance',
    })
    .input(
      v.object({
        'accessPackageCatalog-id': v.string(),
        'accessPackage-id': v.string(),
        'accessPackageAssignmentPolicy-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'accessPackage', 'catalog', 'questions'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyId =
  os
    .route({
      method: 'DELETE',
      path: '/identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Delete navigation property assignmentPolicies for identityGovernance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'accessPackageCatalog-id': v.string(),
        'accessPackage-id': v.string(),
        'accessPackageAssignmentPolicy-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyId =
  os
    .route({
      method: 'PATCH',
      path: '/identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Update the navigation property assignmentPolicies in identityGovernance',
    })
    .input(
      v.object({
        'accessPackageCatalog-id': v.string(),
        'accessPackage-id': v.string(),
        'accessPackageAssignmentPolicy-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdAccessPackage =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}/accessPackage',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Get accessPackage from identityGovernance',
      description: 'Access package containing this policy. Read-only.',
    })
    .input(
      v.object({
        'accessPackageCatalog-id': v.string(),
        'accessPackage-id': v.string(),
        'accessPackageAssignmentPolicy-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdCatalog =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}/catalog',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Get catalog from identityGovernance',
      description: 'Catalog of the access package containing this policy. Read-only.',
    })
    .input(
      v.object({
        'accessPackageCatalog-id': v.string(),
        'accessPackage-id': v.string(),
        'accessPackageAssignmentPolicy-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'accessPackages'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestions =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}/questions',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Get questions from identityGovernance',
    })
    .input(
      v.object({
        'accessPackageCatalog-id': v.string(),
        'accessPackage-id': v.string(),
        'accessPackageAssignmentPolicy-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestions =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}/questions',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Create new navigation property to questions for identityGovernance',
      successStatus: 201,
    })
    .input(
      v.object({
        'accessPackageCatalog-id': v.string(),
        'accessPackage-id': v.string(),
        'accessPackageAssignmentPolicy-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsCount =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}/questions/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'accessPackageCatalog-id': v.string(),
        'accessPackage-id': v.string(),
        'accessPackageAssignmentPolicy-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}/questions/{accessPackageQuestion-id}',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Get questions from identityGovernance',
    })
    .input(
      v.object({
        'accessPackageCatalog-id': v.string(),
        'accessPackage-id': v.string(),
        'accessPackageAssignmentPolicy-id': v.string(),
        'accessPackageQuestion-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId =
  os
    .route({
      method: 'DELETE',
      path: '/identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}/questions/{accessPackageQuestion-id}',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Delete navigation property questions for identityGovernance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'accessPackageCatalog-id': v.string(),
        'accessPackage-id': v.string(),
        'accessPackageAssignmentPolicy-id': v.string(),
        'accessPackageQuestion-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId =
  os
    .route({
      method: 'PATCH',
      path: '/identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}/questions/{accessPackageQuestion-id}',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Update the navigation property questions in identityGovernance',
    })
    .input(
      v.object({
        'accessPackageCatalog-id': v.string(),
        'accessPackage-id': v.string(),
        'accessPackageAssignmentPolicy-id': v.string(),
        'accessPackageQuestion-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdCatalog =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/catalog',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Get catalog from identityGovernance',
    })
    .input(
      v.object({
        'accessPackageCatalog-id': v.string(),
        'accessPackage-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'accessPackages'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleAccessPackages =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/incompatibleAccessPackages',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'List incompatibleAccessPackages',
      description:
        'Retrieve a list of the accessPackage objects that have been marked as incompatible on an accessPackage.  ',
    })
    .input(
      v.object({
        'accessPackageCatalog-id': v.string(),
        'accessPackage-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleAccessPackagesCount =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/incompatibleAccessPackages/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'accessPackageCatalog-id': v.string(),
        'accessPackage-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleAccessPackagesRef =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/incompatibleAccessPackages/$ref',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'List incompatibleAccessPackages',
      description:
        'Retrieve a list of the accessPackage objects that have been marked as incompatible on an accessPackage.  ',
    })
    .input(
      v.object({
        'accessPackageCatalog-id': v.string(),
        'accessPackage-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleAccessPackagesRef =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/incompatibleAccessPackages/$ref',
      tags: ['identityGovernance.entitlementManagement'],
      summary:
        'Create new navigation property ref to incompatibleAccessPackages for identityGovernance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'accessPackageCatalog-id': v.string(),
        'accessPackage-id': v.string(),
        '@odata.id': v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleAccessPackagesAccessPackageId1Ref =
  os
    .route({
      method: 'DELETE',
      path: '/identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/incompatibleAccessPackages/{accessPackage-id1}/$ref',
      tags: ['identityGovernance.entitlementManagement'],
      summary:
        'Delete ref of navigation property incompatibleAccessPackages for identityGovernance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'accessPackageCatalog-id': v.string(),
        'accessPackage-id': v.string(),
        'accessPackage-id1': v.string(),
        '@id': v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleGroups =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/incompatibleGroups',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'List incompatibleGroups',
      description:
        'Retrieve a list of the group objects that have been marked as incompatible on an accessPackage.  ',
    })
    .input(
      v.object({
        'accessPackageCatalog-id': v.string(),
        'accessPackage-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleGroupsCount =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/incompatibleGroups/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'accessPackageCatalog-id': v.string(),
        'accessPackage-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleGroupsRef =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/incompatibleGroups/$ref',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'List incompatibleGroups',
      description:
        'Retrieve a list of the group objects that have been marked as incompatible on an accessPackage.  ',
    })
    .input(
      v.object({
        'accessPackageCatalog-id': v.string(),
        'accessPackage-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleGroupsRef =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/incompatibleGroups/$ref',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Create new navigation property ref to incompatibleGroups for identityGovernance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'accessPackageCatalog-id': v.string(),
        'accessPackage-id': v.string(),
        '@odata.id': v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleGroupsGroupIdRef =
  os
    .route({
      method: 'DELETE',
      path: '/identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/incompatibleGroups/{group-id}/$ref',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Delete ref of navigation property incompatibleGroups for identityGovernance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'accessPackageCatalog-id': v.string(),
        'accessPackage-id': v.string(),
        'group-id': v.string(),
        '@id': v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdMicrosoftGraphGetApplicablePolicyRequirements =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/microsoft.graph.getApplicablePolicyRequirements',
      tags: ['identityGovernance.Actions'],
      summary: 'Invoke action getApplicablePolicyRequirements',
      description:
        'In Azure AD entitlement management, this action retrieves a list of accessPackageAssignmentRequestRequirements objects that the currently signed-in user can use to create an accessPackageAssignmentRequest.  Each requirement object corresponds to an access package assignment policy that the currently signed-in user is allowed to request an assignment for.',
      successStatus: 201,
    })
    .input(v.object({ 'accessPackageCatalog-id': v.string(), 'accessPackage-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementConnectedOrganizations = os
  .route({
    method: 'GET',
    path: '/identityGovernance/entitlementManagement/connectedOrganizations',
    tags: ['identityGovernance.entitlementManagement'],
    summary: 'List connectedOrganizations',
    description: 'Retrieve a list of connectedOrganization objects.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'externalSponsors', 'internalSponsors'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceEntitlementManagementConnectedOrganizations = os
  .route({
    method: 'POST',
    path: '/identityGovernance/entitlementManagement/connectedOrganizations',
    tags: ['identityGovernance.entitlementManagement'],
    summary: 'Create new navigation property to connectedOrganizations for identityGovernance',
    successStatus: 201,
  })
  .input(MicrosoftGraphConnectedOrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementConnectedOrganizationsCount = os
  .route({
    method: 'GET',
    path: '/identityGovernance/entitlementManagement/connectedOrganizations/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationId =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Get connectedOrganizations from identityGovernance',
      description:
        'References to a directory or domain of another organization whose users can request access.',
    })
    .input(
      v.object({
        'connectedOrganization-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'externalSponsors', 'internalSponsors'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationId =
  os
    .route({
      method: 'DELETE',
      path: '/identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Delete navigation property connectedOrganizations for identityGovernance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'connectedOrganization-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationId =
  os
    .route({
      method: 'PATCH',
      path: '/identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Update the navigation property connectedOrganizations in identityGovernance',
    })
    .input(v.object({ 'connectedOrganization-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsors =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}/externalSponsors',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'List externalSponsors',
      description:
        "Retrieve a list of a connectedOrganization's external sponsors.  The external sponsors are a set of users who can approve requests on behalf of other users from that connected organization.",
    })
    .input(
      v.object({
        'connectedOrganization-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'deletedDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsors =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}/externalSponsors',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Create new navigation property to externalSponsors for identityGovernance',
      successStatus: 201,
    })
    .input(v.object({ 'connectedOrganization-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsorsCount =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}/externalSponsors/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'connectedOrganization-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsorsRef =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}/externalSponsors/$ref',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'List externalSponsors',
      description:
        "Retrieve a list of a connectedOrganization's external sponsors.  The external sponsors are a set of users who can approve requests on behalf of other users from that connected organization.",
    })
    .input(
      v.object({
        'connectedOrganization-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsorsRef =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}/externalSponsors/$ref',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Create new navigation property ref to externalSponsors for identityGovernance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({ 'connectedOrganization-id': v.string(), '@odata.id': v.optional(v.string()) }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsorsMicrosoftGraphGetAvailableExtensionProperties =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}/externalSponsors/microsoft.graph.getAvailableExtensionProperties',
      tags: ['identityGovernance.Actions'],
      summary: 'Invoke action getAvailableExtensionProperties',
      description:
        'Return all directory extension definitions that have been registered in a directory, including through multi-tenant apps. The following entities support extension properties:\n+ user\n+ group\n+ administrativeUnit\n+ application\n+ device\n+ organization',
      successStatus: 201,
    })
    .input(
      v.object({
        'connectedOrganization-id': v.string(),
        isSyncedFromOnPremises: v.optional(v.optional(v.nullable(v.boolean()), false)),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsorsMicrosoftGraphGetByIds =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}/externalSponsors/microsoft.graph.getByIds',
      tags: ['identityGovernance.Actions'],
      summary: 'Invoke action getByIds',
      description:
        'Return the directory objects specified in a list of IDs. Some common uses for this function are to:',
      successStatus: 201,
    })
    .input(
      v.object({
        'connectedOrganization-id': v.string(),
        ids: v.optional(v.array(v.string())),
        types: v.optional(v.array(v.nullable(v.string()))),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsorsMicrosoftGraphValidateProperties =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}/externalSponsors/microsoft.graph.validateProperties',
      tags: ['identityGovernance.Actions'],
      summary: 'Invoke action validateProperties',
      description:
        "Validate that a Microsoft 365 group's display name or mail nickname complies with naming policies.  Clients can use this API to determine whether a display name or mail nickname is valid before trying to create a Microsoft 365 group. To validate the properties of an existing group, use the group: validateProperties function. The following policy validations are performed for the display name and mail nickname properties:\n1. Validate the prefix and suffix naming policy\n2. Validate the custom banned words policy\n3. Validate that the mail nickname is unique This API only returns the first validation failure that is encountered. If the properties fail multiple validations, only the first validation failure is returned. However, you can validate both the mail nickname and the display name and receive a collection of validation errors if you are only validating the prefix and suffix naming policy. To learn more about configuring naming policies, see Configure naming policy.",
      successStatus: 204,
      successDescription: 'Success',
    })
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsorsDirectoryObjectIdRef =
  os
    .route({
      method: 'DELETE',
      path: '/identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}/externalSponsors/{directoryObject-id}/$ref',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Delete ref of navigation property externalSponsors for identityGovernance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'connectedOrganization-id': v.string(),
        'directoryObject-id': v.string(),
        '@id': v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsors =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}/internalSponsors',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'List internalSponsors',
      description:
        "Retrieve a list of a connectedOrganization's internal sponsors.  The internal sponsors are a set of users who can approve requests on behalf of other users from that connected organization.",
    })
    .input(
      v.object({
        'connectedOrganization-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'deletedDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsors =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}/internalSponsors',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Create new navigation property to internalSponsors for identityGovernance',
      successStatus: 201,
    })
    .input(v.object({ 'connectedOrganization-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsorsCount =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}/internalSponsors/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'connectedOrganization-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsorsRef =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}/internalSponsors/$ref',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'List internalSponsors',
      description:
        "Retrieve a list of a connectedOrganization's internal sponsors.  The internal sponsors are a set of users who can approve requests on behalf of other users from that connected organization.",
    })
    .input(
      v.object({
        'connectedOrganization-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsorsRef =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}/internalSponsors/$ref',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Create new navigation property ref to internalSponsors for identityGovernance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({ 'connectedOrganization-id': v.string(), '@odata.id': v.optional(v.string()) }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsorsMicrosoftGraphGetAvailableExtensionProperties =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}/internalSponsors/microsoft.graph.getAvailableExtensionProperties',
      tags: ['identityGovernance.Actions'],
      summary: 'Invoke action getAvailableExtensionProperties',
      description:
        'Return all directory extension definitions that have been registered in a directory, including through multi-tenant apps. The following entities support extension properties:\n+ user\n+ group\n+ administrativeUnit\n+ application\n+ device\n+ organization',
      successStatus: 201,
    })
    .input(
      v.object({
        'connectedOrganization-id': v.string(),
        isSyncedFromOnPremises: v.optional(v.optional(v.nullable(v.boolean()), false)),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsorsMicrosoftGraphGetByIds =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}/internalSponsors/microsoft.graph.getByIds',
      tags: ['identityGovernance.Actions'],
      summary: 'Invoke action getByIds',
      description:
        'Return the directory objects specified in a list of IDs. Some common uses for this function are to:',
      successStatus: 201,
    })
    .input(
      v.object({
        'connectedOrganization-id': v.string(),
        ids: v.optional(v.array(v.string())),
        types: v.optional(v.array(v.nullable(v.string()))),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsorsMicrosoftGraphValidateProperties =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}/internalSponsors/microsoft.graph.validateProperties',
      tags: ['identityGovernance.Actions'],
      summary: 'Invoke action validateProperties',
      description:
        "Validate that a Microsoft 365 group's display name or mail nickname complies with naming policies.  Clients can use this API to determine whether a display name or mail nickname is valid before trying to create a Microsoft 365 group. To validate the properties of an existing group, use the group: validateProperties function. The following policy validations are performed for the display name and mail nickname properties:\n1. Validate the prefix and suffix naming policy\n2. Validate the custom banned words policy\n3. Validate that the mail nickname is unique This API only returns the first validation failure that is encountered. If the properties fail multiple validations, only the first validation failure is returned. However, you can validate both the mail nickname and the display name and receive a collection of validation errors if you are only validating the prefix and suffix naming policy. To learn more about configuring naming policies, see Configure naming policy.",
      successStatus: 204,
      successDescription: 'Success',
    })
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsorsDirectoryObjectIdRef =
  os
    .route({
      method: 'DELETE',
      path: '/identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}/internalSponsors/{directoryObject-id}/$ref',
      tags: ['identityGovernance.entitlementManagement'],
      summary: 'Delete ref of navigation property internalSponsors for identityGovernance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'connectedOrganization-id': v.string(),
        'directoryObject-id': v.string(),
        '@id': v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceEntitlementManagementSettings = os
  .route({
    method: 'GET',
    path: '/identityGovernance/entitlementManagement/settings',
    tags: ['identityGovernance.entitlementManagement'],
    summary: 'Get entitlementManagementSettings',
    description: 'Retrieve the properties of an entitlementManagementSettings object.',
  })
  .input(
    v.object({
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'durationUntilExternalUserDeletedAfterBlocked',
              'externalUserLifecycleAction',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceEntitlementManagementSettings = os
  .route({
    method: 'DELETE',
    path: '/identityGovernance/entitlementManagement/settings',
    tags: ['identityGovernance.entitlementManagement'],
    summary: 'Delete navigation property settings for identityGovernance',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityGovernanceEntitlementManagementSettings = os
  .route({
    method: 'PATCH',
    path: '/identityGovernance/entitlementManagement/settings',
    tags: ['identityGovernance.entitlementManagement'],
    summary: 'Update entitlementManagementSettings',
    description:
      'Update an existing entitlementManagementSettings object to change one or more of its properties.',
  })
  .input(MicrosoftGraphEntitlementManagementSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceTermsOfUse = os
  .route({
    method: 'GET',
    path: '/identityGovernance/termsOfUse',
    tags: ['identityGovernance.termsOfUseContainer'],
    summary: 'Get termsOfUse from identityGovernance',
  })
  .input(
    v.object({
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'agreementAcceptances', 'agreements'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'agreementAcceptances', 'agreements'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceTermsOfUse = os
  .route({
    method: 'DELETE',
    path: '/identityGovernance/termsOfUse',
    tags: ['identityGovernance.termsOfUseContainer'],
    summary: 'Delete navigation property termsOfUse for identityGovernance',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityGovernanceTermsOfUse = os
  .route({
    method: 'PATCH',
    path: '/identityGovernance/termsOfUse',
    tags: ['identityGovernance.termsOfUseContainer'],
    summary: 'Update the navigation property termsOfUse in identityGovernance',
  })
  .input(MicrosoftGraphTermsOfUseContainerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceTermsOfUseAgreementAcceptances = os
  .route({
    method: 'GET',
    path: '/identityGovernance/termsOfUse/agreementAcceptances',
    tags: ['identityGovernance.termsOfUseContainer'],
    summary: 'Get agreementAcceptances from identityGovernance',
    description:
      "Represents the current status of a user's response to a company's customizable terms of use agreement.",
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceTermsOfUseAgreementAcceptances = os
  .route({
    method: 'POST',
    path: '/identityGovernance/termsOfUse/agreementAcceptances',
    tags: ['identityGovernance.termsOfUseContainer'],
    summary: 'Create new navigation property to agreementAcceptances for identityGovernance',
    successStatus: 201,
  })
  .input(MicrosoftGraphAgreementAcceptanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceTermsOfUseAgreementAcceptancesCount = os
  .route({
    method: 'GET',
    path: '/identityGovernance/termsOfUse/agreementAcceptances/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceTermsOfUseAgreementAcceptancesAgreementAcceptanceId = os
  .route({
    method: 'GET',
    path: '/identityGovernance/termsOfUse/agreementAcceptances/{agreementAcceptance-id}',
    tags: ['identityGovernance.termsOfUseContainer'],
    summary: 'Get agreementAcceptances from identityGovernance',
    description:
      "Represents the current status of a user's response to a company's customizable terms of use agreement.",
  })
  .input(
    v.object({
      'agreementAcceptance-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceTermsOfUseAgreementAcceptancesAgreementAcceptanceId = os
  .route({
    method: 'DELETE',
    path: '/identityGovernance/termsOfUse/agreementAcceptances/{agreementAcceptance-id}',
    tags: ['identityGovernance.termsOfUseContainer'],
    summary: 'Delete navigation property agreementAcceptances for identityGovernance',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'agreementAcceptance-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityGovernanceTermsOfUseAgreementAcceptancesAgreementAcceptanceId = os
  .route({
    method: 'PATCH',
    path: '/identityGovernance/termsOfUse/agreementAcceptances/{agreementAcceptance-id}',
    tags: ['identityGovernance.termsOfUseContainer'],
    summary: 'Update the navigation property agreementAcceptances in identityGovernance',
  })
  .input(v.object({ 'agreementAcceptance-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceTermsOfUseAgreements = os
  .route({
    method: 'GET',
    path: '/identityGovernance/termsOfUse/agreements',
    tags: ['identityGovernance.termsOfUseContainer'],
    summary: 'List agreements',
    description: 'Retrieve a list of agreement objects.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'acceptances', 'file', 'files'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceTermsOfUseAgreements = os
  .route({
    method: 'POST',
    path: '/identityGovernance/termsOfUse/agreements',
    tags: ['identityGovernance.termsOfUseContainer'],
    summary: 'Create agreement',
    description: 'Create a new agreement object.',
    successStatus: 201,
  })
  .input(MicrosoftGraphAgreementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceTermsOfUseAgreementsCount = os
  .route({
    method: 'GET',
    path: '/identityGovernance/termsOfUse/agreements/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceTermsOfUseAgreementsAgreementId = os
  .route({
    method: 'GET',
    path: '/identityGovernance/termsOfUse/agreements/{agreement-id}',
    tags: ['identityGovernance.termsOfUseContainer'],
    summary: 'Get agreements from identityGovernance',
    description:
      "Represents a tenant's customizable terms of use agreement that's created and managed with Azure Active Directory (Azure AD).",
  })
  .input(
    v.object({
      'agreement-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'acceptances', 'file', 'files'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceTermsOfUseAgreementsAgreementId = os
  .route({
    method: 'DELETE',
    path: '/identityGovernance/termsOfUse/agreements/{agreement-id}',
    tags: ['identityGovernance.termsOfUseContainer'],
    summary: 'Delete navigation property agreements for identityGovernance',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'agreement-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityGovernanceTermsOfUseAgreementsAgreementId = os
  .route({
    method: 'PATCH',
    path: '/identityGovernance/termsOfUse/agreements/{agreement-id}',
    tags: ['identityGovernance.termsOfUseContainer'],
    summary: 'Update the navigation property agreements in identityGovernance',
  })
  .input(v.object({ 'agreement-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceTermsOfUseAgreementsAgreementIdAcceptances = os
  .route({
    method: 'GET',
    path: '/identityGovernance/termsOfUse/agreements/{agreement-id}/acceptances',
    tags: ['identityGovernance.termsOfUseContainer'],
    summary: 'List acceptances',
    description: 'Get the details about the acceptance records for a specific agreement.',
  })
  .input(
    v.object({
      'agreement-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceTermsOfUseAgreementsAgreementIdAcceptances = os
  .route({
    method: 'POST',
    path: '/identityGovernance/termsOfUse/agreements/{agreement-id}/acceptances',
    tags: ['identityGovernance.termsOfUseContainer'],
    summary: 'Create new navigation property to acceptances for identityGovernance',
    successStatus: 201,
  })
  .input(v.object({ 'agreement-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceTermsOfUseAgreementsAgreementIdAcceptancesCount = os
  .route({
    method: 'GET',
    path: '/identityGovernance/termsOfUse/agreements/{agreement-id}/acceptances/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'agreement-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceTermsOfUseAgreementsAgreementIdAcceptancesAgreementAcceptanceId =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/termsOfUse/agreements/{agreement-id}/acceptances/{agreementAcceptance-id}',
      tags: ['identityGovernance.termsOfUseContainer'],
      summary: 'Get acceptances from identityGovernance',
      description: 'Read-only. Information about acceptances of this agreement.',
    })
    .input(
      v.object({
        'agreement-id': v.string(),
        'agreementAcceptance-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceTermsOfUseAgreementsAgreementIdAcceptancesAgreementAcceptanceId =
  os
    .route({
      method: 'DELETE',
      path: '/identityGovernance/termsOfUse/agreements/{agreement-id}/acceptances/{agreementAcceptance-id}',
      tags: ['identityGovernance.termsOfUseContainer'],
      summary: 'Delete navigation property acceptances for identityGovernance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'agreement-id': v.string(), 'agreementAcceptance-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityGovernanceTermsOfUseAgreementsAgreementIdAcceptancesAgreementAcceptanceId =
  os
    .route({
      method: 'PATCH',
      path: '/identityGovernance/termsOfUse/agreements/{agreement-id}/acceptances/{agreementAcceptance-id}',
      tags: ['identityGovernance.termsOfUseContainer'],
      summary: 'Update the navigation property acceptances in identityGovernance',
    })
    .input(v.object({ 'agreement-id': v.string(), 'agreementAcceptance-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceTermsOfUseAgreementsAgreementIdFile = os
  .route({
    method: 'GET',
    path: '/identityGovernance/termsOfUse/agreements/{agreement-id}/file',
    tags: ['identityGovernance.termsOfUseContainer'],
    summary: 'Get agreementFile',
    description:
      'Retrieve the details of the default file for an agreement, including the language and version information. The file information is specified through the agreementFile object.',
  })
  .input(
    v.object({
      'agreement-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'localizations'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceTermsOfUseAgreementsAgreementIdFile = os
  .route({
    method: 'DELETE',
    path: '/identityGovernance/termsOfUse/agreements/{agreement-id}/file',
    tags: ['identityGovernance.termsOfUseContainer'],
    summary: 'Delete navigation property file for identityGovernance',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'agreement-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityGovernanceTermsOfUseAgreementsAgreementIdFile = os
  .route({
    method: 'PATCH',
    path: '/identityGovernance/termsOfUse/agreements/{agreement-id}/file',
    tags: ['identityGovernance.termsOfUseContainer'],
    summary: 'Update the navigation property file in identityGovernance',
  })
  .input(v.object({ 'agreement-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizations = os
  .route({
    method: 'GET',
    path: '/identityGovernance/termsOfUse/agreements/{agreement-id}/file/localizations',
    tags: ['identityGovernance.termsOfUseContainer'],
    summary: 'Get localizations from identityGovernance',
    description:
      'The localized version of the terms of use agreement files attached to the agreement.',
  })
  .input(
    v.object({
      'agreement-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'versions'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizations = os
  .route({
    method: 'POST',
    path: '/identityGovernance/termsOfUse/agreements/{agreement-id}/file/localizations',
    tags: ['identityGovernance.termsOfUseContainer'],
    summary: 'Create new navigation property to localizations for identityGovernance',
    successStatus: 201,
  })
  .input(v.object({ 'agreement-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsCount = os
  .route({
    method: 'GET',
    path: '/identityGovernance/termsOfUse/agreements/{agreement-id}/file/localizations/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'agreement-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationId =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/termsOfUse/agreements/{agreement-id}/file/localizations/{agreementFileLocalization-id}',
      tags: ['identityGovernance.termsOfUseContainer'],
      summary: 'Get localizations from identityGovernance',
      description:
        'The localized version of the terms of use agreement files attached to the agreement.',
    })
    .input(
      v.object({
        'agreement-id': v.string(),
        'agreementFileLocalization-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'versions'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationId =
  os
    .route({
      method: 'DELETE',
      path: '/identityGovernance/termsOfUse/agreements/{agreement-id}/file/localizations/{agreementFileLocalization-id}',
      tags: ['identityGovernance.termsOfUseContainer'],
      summary: 'Delete navigation property localizations for identityGovernance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'agreement-id': v.string(), 'agreementFileLocalization-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationId =
  os
    .route({
      method: 'PATCH',
      path: '/identityGovernance/termsOfUse/agreements/{agreement-id}/file/localizations/{agreementFileLocalization-id}',
      tags: ['identityGovernance.termsOfUseContainer'],
      summary: 'Update the navigation property localizations in identityGovernance',
    })
    .input(v.object({ 'agreement-id': v.string(), 'agreementFileLocalization-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersions =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/termsOfUse/agreements/{agreement-id}/file/localizations/{agreementFileLocalization-id}/versions',
      tags: ['identityGovernance.termsOfUseContainer'],
      summary: 'Get versions from identityGovernance',
      description:
        'Read-only. Customized versions of the terms of use agreement in the Azure AD tenant.',
    })
    .input(
      v.object({
        'agreement-id': v.string(),
        'agreementFileLocalization-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersions =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/termsOfUse/agreements/{agreement-id}/file/localizations/{agreementFileLocalization-id}/versions',
      tags: ['identityGovernance.termsOfUseContainer'],
      summary: 'Create new navigation property to versions for identityGovernance',
      successStatus: 201,
    })
    .input(v.object({ 'agreement-id': v.string(), 'agreementFileLocalization-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersionsCount =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/termsOfUse/agreements/{agreement-id}/file/localizations/{agreementFileLocalization-id}/versions/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'agreement-id': v.string(),
        'agreementFileLocalization-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersionsAgreementFileVersionId =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/termsOfUse/agreements/{agreement-id}/file/localizations/{agreementFileLocalization-id}/versions/{agreementFileVersion-id}',
      tags: ['identityGovernance.termsOfUseContainer'],
      summary: 'Get versions from identityGovernance',
      description:
        'Read-only. Customized versions of the terms of use agreement in the Azure AD tenant.',
    })
    .input(
      v.object({
        'agreement-id': v.string(),
        'agreementFileLocalization-id': v.string(),
        'agreementFileVersion-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersionsAgreementFileVersionId =
  os
    .route({
      method: 'DELETE',
      path: '/identityGovernance/termsOfUse/agreements/{agreement-id}/file/localizations/{agreementFileLocalization-id}/versions/{agreementFileVersion-id}',
      tags: ['identityGovernance.termsOfUseContainer'],
      summary: 'Delete navigation property versions for identityGovernance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'agreement-id': v.string(),
        'agreementFileLocalization-id': v.string(),
        'agreementFileVersion-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersionsAgreementFileVersionId =
  os
    .route({
      method: 'PATCH',
      path: '/identityGovernance/termsOfUse/agreements/{agreement-id}/file/localizations/{agreementFileLocalization-id}/versions/{agreementFileVersion-id}',
      tags: ['identityGovernance.termsOfUseContainer'],
      summary: 'Update the navigation property versions in identityGovernance',
    })
    .input(
      v.object({
        'agreement-id': v.string(),
        'agreementFileLocalization-id': v.string(),
        'agreementFileVersion-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceTermsOfUseAgreementsAgreementIdFiles = os
  .route({
    method: 'GET',
    path: '/identityGovernance/termsOfUse/agreements/{agreement-id}/files',
    tags: ['identityGovernance.termsOfUseContainer'],
    summary: 'Get files from identityGovernance',
    description:
      'PDFs linked to this agreement. This property is in the process of being deprecated. Use the  file property instead. Supports $expand.',
  })
  .input(
    v.object({
      'agreement-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'versions'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceTermsOfUseAgreementsAgreementIdFiles = os
  .route({
    method: 'POST',
    path: '/identityGovernance/termsOfUse/agreements/{agreement-id}/files',
    tags: ['identityGovernance.termsOfUseContainer'],
    summary: 'Create agreementFileLocalization',
    description: 'Create a new localized agreement file.',
    successStatus: 201,
  })
  .input(v.object({ 'agreement-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesCount = os
  .route({
    method: 'GET',
    path: '/identityGovernance/termsOfUse/agreements/{agreement-id}/files/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'agreement-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationId =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/termsOfUse/agreements/{agreement-id}/files/{agreementFileLocalization-id}',
      tags: ['identityGovernance.termsOfUseContainer'],
      summary: 'Get files from identityGovernance',
      description:
        'PDFs linked to this agreement. This property is in the process of being deprecated. Use the  file property instead. Supports $expand.',
    })
    .input(
      v.object({
        'agreement-id': v.string(),
        'agreementFileLocalization-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'versions'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationId =
  os
    .route({
      method: 'DELETE',
      path: '/identityGovernance/termsOfUse/agreements/{agreement-id}/files/{agreementFileLocalization-id}',
      tags: ['identityGovernance.termsOfUseContainer'],
      summary: 'Delete navigation property files for identityGovernance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'agreement-id': v.string(), 'agreementFileLocalization-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationId =
  os
    .route({
      method: 'PATCH',
      path: '/identityGovernance/termsOfUse/agreements/{agreement-id}/files/{agreementFileLocalization-id}',
      tags: ['identityGovernance.termsOfUseContainer'],
      summary: 'Update the navigation property files in identityGovernance',
    })
    .input(v.object({ 'agreement-id': v.string(), 'agreementFileLocalization-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationIdVersions =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/termsOfUse/agreements/{agreement-id}/files/{agreementFileLocalization-id}/versions',
      tags: ['identityGovernance.termsOfUseContainer'],
      summary: 'Get versions from identityGovernance',
      description:
        'Read-only. Customized versions of the terms of use agreement in the Azure AD tenant.',
    })
    .input(
      v.object({
        'agreement-id': v.string(),
        'agreementFileLocalization-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationIdVersions =
  os
    .route({
      method: 'POST',
      path: '/identityGovernance/termsOfUse/agreements/{agreement-id}/files/{agreementFileLocalization-id}/versions',
      tags: ['identityGovernance.termsOfUseContainer'],
      summary: 'Create new navigation property to versions for identityGovernance',
      successStatus: 201,
    })
    .input(v.object({ 'agreement-id': v.string(), 'agreementFileLocalization-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationIdVersionsCount =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/termsOfUse/agreements/{agreement-id}/files/{agreementFileLocalization-id}/versions/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'agreement-id': v.string(),
        'agreementFileLocalization-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationIdVersionsAgreementFileVersionId =
  os
    .route({
      method: 'GET',
      path: '/identityGovernance/termsOfUse/agreements/{agreement-id}/files/{agreementFileLocalization-id}/versions/{agreementFileVersion-id}',
      tags: ['identityGovernance.termsOfUseContainer'],
      summary: 'Get versions from identityGovernance',
      description:
        'Read-only. Customized versions of the terms of use agreement in the Azure AD tenant.',
    })
    .input(
      v.object({
        'agreement-id': v.string(),
        'agreementFileLocalization-id': v.string(),
        'agreementFileVersion-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationIdVersionsAgreementFileVersionId =
  os
    .route({
      method: 'DELETE',
      path: '/identityGovernance/termsOfUse/agreements/{agreement-id}/files/{agreementFileLocalization-id}/versions/{agreementFileVersion-id}',
      tags: ['identityGovernance.termsOfUseContainer'],
      summary: 'Delete navigation property versions for identityGovernance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'agreement-id': v.string(),
        'agreementFileLocalization-id': v.string(),
        'agreementFileVersion-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationIdVersionsAgreementFileVersionId =
  os
    .route({
      method: 'PATCH',
      path: '/identityGovernance/termsOfUse/agreements/{agreement-id}/files/{agreementFileLocalization-id}/versions/{agreementFileVersion-id}',
      tags: ['identityGovernance.termsOfUseContainer'],
      summary: 'Update the navigation property versions in identityGovernance',
    })
    .input(
      v.object({
        'agreement-id': v.string(),
        'agreementFileLocalization-id': v.string(),
        'agreementFileVersion-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })
