import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSelf = os.getSelf.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSelf = os.putSelf.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSelf = os.deleteSelf.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSelfAddons = os.getSelfAddons.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSelfAddons = os.postSelfAddons.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSelfAddonsPreorders = os.postSelfAddonsPreorders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSelfAddonsAddonId = os.getSelfAddonsAddonId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSelfAddonsAddonId = os.putSelfAddonsAddonId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSelfAddonsAddonId = os.deleteSelfAddonsAddonId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSelfAddonsAddonIdApplications = os.getSelfAddonsAddonIdApplications.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSelfAddonsAddonIdEnv = os.getSelfAddonsAddonIdEnv.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSelfAddonsAddonIdPlan = os.putSelfAddonsAddonIdPlan.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSelfAddonsAddonIdSso = os.getSelfAddonsAddonIdSso.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSelfAddonsAddonIdTags = os.getSelfAddonsAddonIdTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSelfAddonsAddonIdTagsTag = os.putSelfAddonsAddonIdTagsTag.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSelfAddonsAddonIdTagsTag = os.deleteSelfAddonsAddonIdTagsTag.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSelfApplications = os.getSelfApplications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSelfApplications = os.postSelfApplications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSelfApplicationsAppId = os.getSelfApplicationsAppId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSelfApplicationsAppId = os.putSelfApplicationsAppId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSelfApplicationsAppId = os.deleteSelfApplicationsAppId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSelfApplicationsAppIdAddons = os.getSelfApplicationsAppIdAddons.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSelfApplicationsAppIdAddons = os.postSelfApplicationsAppIdAddons.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSelfApplicationsAppIdAddonsEnv = os.getSelfApplicationsAppIdAddonsEnv.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSelfApplicationsAppIdAddonsAddonId =
  os.deleteSelfApplicationsAppIdAddonsAddonId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSelfApplicationsAppIdBranch = os.putSelfApplicationsAppIdBranch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSelfApplicationsAppIdBranches = os.getSelfApplicationsAppIdBranches.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSelfApplicationsAppIdBuildflavor = os.putSelfApplicationsAppIdBuildflavor.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSelfApplicationsAppIdDependencies = os.getSelfApplicationsAppIdDependencies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSelfApplicationsAppIdDependenciesEnv =
  os.getSelfApplicationsAppIdDependenciesEnv.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSelfApplicationsAppIdDependenciesDependencyId =
  os.putSelfApplicationsAppIdDependenciesDependencyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSelfApplicationsAppIdDependenciesDependencyId =
  os.deleteSelfApplicationsAppIdDependenciesDependencyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSelfApplicationsAppIdDependents = os.getSelfApplicationsAppIdDependents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSelfApplicationsAppIdDeployments = os.getSelfApplicationsAppIdDeployments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSelfApplicationsAppIdDeploymentsDeploymentId =
  os.getSelfApplicationsAppIdDeploymentsDeploymentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSelfApplicationsAppIdDeploymentsDeploymentIdInstances =
  os.deleteSelfApplicationsAppIdDeploymentsDeploymentIdInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSelfApplicationsAppIdEnv = os.getSelfApplicationsAppIdEnv.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSelfApplicationsAppIdEnv = os.putSelfApplicationsAppIdEnv.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSelfApplicationsAppIdEnvEnvName = os.putSelfApplicationsAppIdEnvEnvName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSelfApplicationsAppIdEnvEnvName =
  os.deleteSelfApplicationsAppIdEnvEnvName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSelfApplicationsAppIdExposedEnv = os.getSelfApplicationsAppIdExposedEnv.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSelfApplicationsAppIdExposedEnv = os.putSelfApplicationsAppIdExposedEnv.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSelfApplicationsAppIdInstances = os.getSelfApplicationsAppIdInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSelfApplicationsAppIdInstances = os.postSelfApplicationsAppIdInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSelfApplicationsAppIdInstances = os.deleteSelfApplicationsAppIdInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSelfApplicationsAppIdInstancesInstanceId =
  os.getSelfApplicationsAppIdInstancesInstanceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSelfApplicationsAppIdTags = os.getSelfApplicationsAppIdTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSelfApplicationsAppIdTagsTag = os.putSelfApplicationsAppIdTagsTag.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSelfApplicationsAppIdTagsTag = os.deleteSelfApplicationsAppIdTagsTag.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSelfApplicationsAppIdVhosts = os.getSelfApplicationsAppIdVhosts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSelfApplicationsAppIdVhostsFavourite =
  os.getSelfApplicationsAppIdVhostsFavourite.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSelfApplicationsAppIdVhostsFavourite =
  os.putSelfApplicationsAppIdVhostsFavourite.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSelfApplicationsAppIdVhostsFavourite =
  os.deleteSelfApplicationsAppIdVhostsFavourite.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSelfApplicationsAppIdVhostsDomain = os.putSelfApplicationsAppIdVhostsDomain.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSelfApplicationsAppIdVhostsDomain =
  os.deleteSelfApplicationsAppIdVhostsDomain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSelfAvatar = os.putSelfAvatar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSelfChangePassword = os.putSelfChangePassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSelfCliTokens = os.getSelfCliTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSelfConfirmationEmail = os.getSelfConfirmationEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSelfConsumers = os.getSelfConsumers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSelfConsumers = os.postSelfConsumers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSelfConsumersKey = os.getSelfConsumersKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSelfConsumersKey = os.putSelfConsumersKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSelfConsumersKey = os.deleteSelfConsumersKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSelfConsumersKeySecret = os.getSelfConsumersKeySecret.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSelfConsumptions = os.getSelfConsumptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSelfCredits = os.getSelfCredits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSelfEmails = os.getSelfEmails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSelfEmailsEmail = os.putSelfEmailsEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSelfEmailsEmail = os.deleteSelfEmailsEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSelfId = os.getSelfId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSelfInstances = os.getSelfInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSelfKeys = os.getSelfKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSelfKeysKey = os.putSelfKeysKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSelfKeysKey = os.deleteSelfKeysKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSelfMfaKind = os.postSelfMfaKind.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSelfMfaKind = os.putSelfMfaKind.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSelfMfaKind = os.deleteSelfMfaKind.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSelfMfaKindBackupcodes = os.getSelfMfaKindBackupcodes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSelfMfaKindConfirmation = os.postSelfMfaKindConfirmation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSelfPaymentInfo = os.getSelfPaymentInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSelfPaymentsBillings = os.getSelfPaymentsBillings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSelfPaymentsBillings = os.postSelfPaymentsBillings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSelfPaymentsBillingsBid = os.getSelfPaymentsBillingsBid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSelfPaymentsBillingsBid = os.putSelfPaymentsBillingsBid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSelfPaymentsBillingsBid = os.deleteSelfPaymentsBillingsBid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSelfPaymentsBillingsBidPdf = os.getSelfPaymentsBillingsBidPdf.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSelfPaymentsFullpricePrice = os.getSelfPaymentsFullpricePrice.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSelfPaymentsMethods = os.getSelfPaymentsMethods.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSelfPaymentsMethods = os.postSelfPaymentsMethods.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSelfPaymentsMethodsDefault = os.getSelfPaymentsMethodsDefault.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSelfPaymentsMethodsDefault = os.putSelfPaymentsMethodsDefault.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSelfPaymentsMethodsMId = os.deleteSelfPaymentsMethodsMId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSelfPaymentsMonthlyinvoice = os.getSelfPaymentsMonthlyinvoice.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSelfPaymentsMonthlyinvoiceMaxcredit =
  os.putSelfPaymentsMonthlyinvoiceMaxcredit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSelfPaymentsRecurring = os.getSelfPaymentsRecurring.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSelfPaymentsRecurring = os.deleteSelfPaymentsRecurring.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSelfPaymentsTokensStripe = os.getSelfPaymentsTokensStripe.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSelfTokens = os.getSelfTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSelfTokens = os.deleteSelfTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSelfTokensToken = os.deleteSelfTokensToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSelfValidateEmail = os.getSelfValidateEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
