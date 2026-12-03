import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIdentity = os.getIdentity.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchIdentity = os.patchIdentity.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIdentityApiConnectors = os.getIdentityApiConnectors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIdentityApiConnectors = os.postIdentityApiConnectors.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIdentityApiConnectorsCount = os.getIdentityApiConnectorsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIdentityApiConnectorsIdentityApiConnectorId =
  os.getIdentityApiConnectorsIdentityApiConnectorId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIdentityApiConnectorsIdentityApiConnectorId =
  os.deleteIdentityApiConnectorsIdentityApiConnectorId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchIdentityApiConnectorsIdentityApiConnectorId =
  os.patchIdentityApiConnectorsIdentityApiConnectorId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIdentityApiConnectorsIdentityApiConnectorIdMicrosoftGraphUploadClientCertificate =
  os.postIdentityApiConnectorsIdentityApiConnectorIdMicrosoftGraphUploadClientCertificate.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getIdentityB2xUserFlows = os.getIdentityB2xUserFlows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIdentityB2xUserFlows = os.postIdentityB2xUserFlows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIdentityB2xUserFlowsCount = os.getIdentityB2xUserFlowsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIdentityB2xUserFlowsB2xIdentityUserFlowId =
  os.getIdentityB2xUserFlowsB2xIdentityUserFlowId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIdentityB2xUserFlowsB2xIdentityUserFlowId =
  os.deleteIdentityB2xUserFlowsB2xIdentityUserFlowId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchIdentityB2xUserFlowsB2xIdentityUserFlowId =
  os.patchIdentityB2xUserFlowsB2xIdentityUserFlowId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdIdentityProviders =
  os.getIdentityB2xUserFlowsB2xIdentityUserFlowIdIdentityProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdIdentityProvidersCount =
  os.getIdentityB2xUserFlowsB2xIdentityUserFlowIdIdentityProvidersCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdIdentityProvidersIdentityProviderId =
  os.getIdentityB2xUserFlowsB2xIdentityUserFlowIdIdentityProvidersIdentityProviderId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguages =
  os.getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguages =
  os.postIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesCount =
  os.getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationId =
  os.getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationId =
  os.deleteIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationId =
  os.patchIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPages =
  os.getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPages.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPages =
  os.postIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPages.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesCount =
  os.getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesUserFlowLanguagePageId =
  os.getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesUserFlowLanguagePageId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesUserFlowLanguagePageId =
  os.deleteIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesUserFlowLanguagePageId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesUserFlowLanguagePageId =
  os.patchIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesUserFlowLanguagePageId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesUserFlowLanguagePageIdValue =
  os.getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesUserFlowLanguagePageIdValue.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesUserFlowLanguagePageIdValue =
  os.putIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesUserFlowLanguagePageIdValue.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPages =
  os.getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPages.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPages =
  os.postIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPages.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesCount =
  os.getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesUserFlowLanguagePageId =
  os.getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesUserFlowLanguagePageId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesUserFlowLanguagePageId =
  os.deleteIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesUserFlowLanguagePageId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesUserFlowLanguagePageId =
  os.patchIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesUserFlowLanguagePageId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesUserFlowLanguagePageIdValue =
  os.getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesUserFlowLanguagePageIdValue.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesUserFlowLanguagePageIdValue =
  os.putIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesUserFlowLanguagePageIdValue.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignments =
  os.getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignments.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignments =
  os.postIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignments.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsCount =
  os.getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsMicrosoftGraphGetOrder =
  os.getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsMicrosoftGraphGetOrder.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsMicrosoftGraphSetOrder =
  os.postIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsMicrosoftGraphSetOrder.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsIdentityUserFlowAttributeAssignmentId =
  os.getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsIdentityUserFlowAttributeAssignmentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsIdentityUserFlowAttributeAssignmentId =
  os.deleteIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsIdentityUserFlowAttributeAssignmentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsIdentityUserFlowAttributeAssignmentId =
  os.patchIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsIdentityUserFlowAttributeAssignmentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsIdentityUserFlowAttributeAssignmentIdUserAttribute =
  os.getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsIdentityUserFlowAttributeAssignmentIdUserAttribute.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserFlowIdentityProviders =
  os.getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserFlowIdentityProviders.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserFlowIdentityProvidersCount =
  os.getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserFlowIdentityProvidersCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserFlowIdentityProvidersRef =
  os.getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserFlowIdentityProvidersRef.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postIdentityB2xUserFlowsB2xIdentityUserFlowIdUserFlowIdentityProvidersRef =
  os.postIdentityB2xUserFlowsB2xIdentityUserFlowIdUserFlowIdentityProvidersRef.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteIdentityB2xUserFlowsB2xIdentityUserFlowIdUserFlowIdentityProvidersIdentityProviderBaseIdRef =
  os.deleteIdentityB2xUserFlowsB2xIdentityUserFlowIdUserFlowIdentityProvidersIdentityProviderBaseIdRef.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getIdentityConditionalAccess = os.getIdentityConditionalAccess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteIdentityConditionalAccess = os.deleteIdentityConditionalAccess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchIdentityConditionalAccess = os.patchIdentityConditionalAccess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIdentityConditionalAccessAuthenticationContextClassReferences =
  os.getIdentityConditionalAccessAuthenticationContextClassReferences.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postIdentityConditionalAccessAuthenticationContextClassReferences =
  os.postIdentityConditionalAccessAuthenticationContextClassReferences.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getIdentityConditionalAccessAuthenticationContextClassReferencesCount =
  os.getIdentityConditionalAccessAuthenticationContextClassReferencesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getIdentityConditionalAccessAuthenticationContextClassReferencesAuthenticationContextClassReferenceId =
  os.getIdentityConditionalAccessAuthenticationContextClassReferencesAuthenticationContextClassReferenceId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteIdentityConditionalAccessAuthenticationContextClassReferencesAuthenticationContextClassReferenceId =
  os.deleteIdentityConditionalAccessAuthenticationContextClassReferencesAuthenticationContextClassReferenceId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchIdentityConditionalAccessAuthenticationContextClassReferencesAuthenticationContextClassReferenceId =
  os.patchIdentityConditionalAccessAuthenticationContextClassReferencesAuthenticationContextClassReferenceId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getIdentityConditionalAccessNamedLocations =
  os.getIdentityConditionalAccessNamedLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIdentityConditionalAccessNamedLocations =
  os.postIdentityConditionalAccessNamedLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIdentityConditionalAccessNamedLocationsCount =
  os.getIdentityConditionalAccessNamedLocationsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIdentityConditionalAccessNamedLocationsNamedLocationId =
  os.getIdentityConditionalAccessNamedLocationsNamedLocationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIdentityConditionalAccessNamedLocationsNamedLocationId =
  os.deleteIdentityConditionalAccessNamedLocationsNamedLocationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchIdentityConditionalAccessNamedLocationsNamedLocationId =
  os.patchIdentityConditionalAccessNamedLocationsNamedLocationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIdentityConditionalAccessPolicies = os.getIdentityConditionalAccessPolicies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postIdentityConditionalAccessPolicies =
  os.postIdentityConditionalAccessPolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIdentityConditionalAccessPoliciesCount =
  os.getIdentityConditionalAccessPoliciesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIdentityConditionalAccessPoliciesConditionalAccessPolicyId =
  os.getIdentityConditionalAccessPoliciesConditionalAccessPolicyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIdentityConditionalAccessPoliciesConditionalAccessPolicyId =
  os.deleteIdentityConditionalAccessPoliciesConditionalAccessPolicyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchIdentityConditionalAccessPoliciesConditionalAccessPolicyId =
  os.patchIdentityConditionalAccessPoliciesConditionalAccessPolicyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getIdentityConditionalAccessTemplates =
  os.getIdentityConditionalAccessTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIdentityConditionalAccessTemplatesCount =
  os.getIdentityConditionalAccessTemplatesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIdentityConditionalAccessTemplatesConditionalAccessTemplateId =
  os.getIdentityConditionalAccessTemplatesConditionalAccessTemplateId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getIdentityIdentityProviders = os.getIdentityIdentityProviders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postIdentityIdentityProviders = os.postIdentityIdentityProviders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIdentityIdentityProvidersCount = os.getIdentityIdentityProvidersCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIdentityIdentityProvidersMicrosoftGraphAvailableProviderTypes =
  os.getIdentityIdentityProvidersMicrosoftGraphAvailableProviderTypes.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getIdentityIdentityProvidersIdentityProviderBaseId =
  os.getIdentityIdentityProvidersIdentityProviderBaseId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIdentityIdentityProvidersIdentityProviderBaseId =
  os.deleteIdentityIdentityProvidersIdentityProviderBaseId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchIdentityIdentityProvidersIdentityProviderBaseId =
  os.patchIdentityIdentityProvidersIdentityProviderBaseId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIdentityUserFlowAttributes = os.getIdentityUserFlowAttributes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postIdentityUserFlowAttributes = os.postIdentityUserFlowAttributes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIdentityUserFlowAttributesCount = os.getIdentityUserFlowAttributesCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIdentityUserFlowAttributesIdentityUserFlowAttributeId =
  os.getIdentityUserFlowAttributesIdentityUserFlowAttributeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIdentityUserFlowAttributesIdentityUserFlowAttributeId =
  os.deleteIdentityUserFlowAttributesIdentityUserFlowAttributeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchIdentityUserFlowAttributesIdentityUserFlowAttributeId =
  os.patchIdentityUserFlowAttributesIdentityUserFlowAttributeId.handler(async ({ input }) => { throw new Error('Not implemented') })
