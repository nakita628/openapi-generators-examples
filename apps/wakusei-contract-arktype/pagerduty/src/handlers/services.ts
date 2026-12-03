import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getServices = os.getServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postServices = os.postServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServicesId = os.getServicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putServicesId = os.putServicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteServicesId = os.deleteServicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServicesIdAuditRecords = os.getServicesIdAuditRecords.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getServicesIdChangeEvents = os.getServicesIdChangeEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postServicesIdIntegrations = os.postServicesIdIntegrations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getServicesIdIntegrationsIntegrationId =
  os.getServicesIdIntegrationsIntegrationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putServicesIdIntegrationsIntegrationId =
  os.putServicesIdIntegrationsIntegrationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServicesIdRules = os.getServicesIdRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postServicesIdRules = os.postServicesIdRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postServicesIdRulesConvert = os.postServicesIdRulesConvert.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getServicesIdRulesRuleId = os.getServicesIdRulesRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putServicesIdRulesRuleId = os.putServicesIdRulesRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteServicesIdRulesRuleId = os.deleteServicesIdRulesRuleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getServicesCustomFields = os.getServicesCustomFields.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postServicesCustomFields = os.postServicesCustomFields.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServicesCustomFieldsFieldId = os.getServicesCustomFieldsFieldId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putServicesCustomFieldsFieldId = os.putServicesCustomFieldsFieldId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteServicesCustomFieldsFieldId = os.deleteServicesCustomFieldsFieldId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getServicesCustomFieldsFieldIdFieldOptions =
  os.getServicesCustomFieldsFieldIdFieldOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postServicesCustomFieldsFieldIdFieldOptions =
  os.postServicesCustomFieldsFieldIdFieldOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServicesCustomFieldsFieldIdFieldOptionsFieldOptionId =
  os.getServicesCustomFieldsFieldIdFieldOptionsFieldOptionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putServicesCustomFieldsFieldIdFieldOptionsFieldOptionId =
  os.putServicesCustomFieldsFieldIdFieldOptionsFieldOptionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteServicesCustomFieldsFieldIdFieldOptionsFieldOptionId =
  os.deleteServicesCustomFieldsFieldIdFieldOptionsFieldOptionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServicesIdCustomFieldsValues = os.getServicesIdCustomFieldsValues.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putServicesIdCustomFieldsValues = os.putServicesIdCustomFieldsValues.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getServicesIdEnablements = os.getServicesIdEnablements.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putServicesIdEnablementsFeatureName = os.putServicesIdEnablementsFeatureName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
