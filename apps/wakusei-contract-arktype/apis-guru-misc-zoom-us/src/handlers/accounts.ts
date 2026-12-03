import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccounts = os.getAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccounts = os.postAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsAccountId = os.getAccountsAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountsAccountId = os.deleteAccountsAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsAccountIdBilling = os.getAccountsAccountIdBilling.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAccountsAccountIdBilling = os.patchAccountsAccountIdBilling.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsAccountIdBillingInvoices = os.getAccountsAccountIdBillingInvoices.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsAccountIdBillingInvoicesInvoiceId =
  os.getAccountsAccountIdBillingInvoicesInvoiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsAccountIdLockSettings = os.getAccountsAccountIdLockSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAccountsAccountIdLockSettings = os.patchAccountsAccountIdLockSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsAccountIdManagedDomains = os.getAccountsAccountIdManagedDomains.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAccountsAccountIdOptions = os.patchAccountsAccountIdOptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAccountsAccountIdOwner = os.putAccountsAccountIdOwner.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAccountsAccountIdPhoneSettings = os.patchAccountsAccountIdPhoneSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAccountsAccountIdPhoneSetup = os.postAccountsAccountIdPhoneSetup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAccountsAccountIdPhoneSipTrunkTrunks =
  os.postAccountsAccountIdPhoneSipTrunkTrunks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAccountsAccountIdPhoneSipTrunkTrunksSipTrunkId =
  os.patchAccountsAccountIdPhoneSipTrunkTrunksSipTrunkId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsAccountIdPlans = os.getAccountsAccountIdPlans.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAccountsAccountIdPlans = os.postAccountsAccountIdPlans.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAccountsAccountIdPlansAddons = os.postAccountsAccountIdPlansAddons.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAccountsAccountIdPlansAddons = os.putAccountsAccountIdPlansAddons.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAccountsAccountIdPlansAddonsStatus =
  os.patchAccountsAccountIdPlansAddonsStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccountsAccountIdPlansBase = os.putAccountsAccountIdPlansBase.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAccountsAccountIdPlansBaseStatus =
  os.patchAccountsAccountIdPlansBaseStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsAccountIdPlansUsage = os.getAccountsAccountIdPlansUsage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsAccountIdRecordings = os.getAccountsAccountIdRecordings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsAccountIdSettings = os.getAccountsAccountIdSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAccountsAccountIdSettings = os.patchAccountsAccountIdSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAccountsAccountIdSettingsVirtualBackgrounds =
  os.postAccountsAccountIdSettingsVirtualBackgrounds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountsAccountIdSettingsVirtualBackgrounds =
  os.deleteAccountsAccountIdSettingsVirtualBackgrounds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsAccountIdSipTrunkCalloutCountries =
  os.getAccountsAccountIdSipTrunkCalloutCountries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountsAccountIdSipTrunkCalloutCountries =
  os.postAccountsAccountIdSipTrunkCalloutCountries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountsAccountIdSipTrunkCalloutCountriesCountryId =
  os.deleteAccountsAccountIdSipTrunkCalloutCountriesCountryId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsAccountIdSipTrunkInternalNumbers =
  os.getAccountsAccountIdSipTrunkInternalNumbers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountsAccountIdSipTrunkInternalNumbers =
  os.postAccountsAccountIdSipTrunkInternalNumbers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountsAccountIdSipTrunkInternalNumbersNumberId =
  os.deleteAccountsAccountIdSipTrunkInternalNumbersNumberId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountsAccountIdSipTrunkNumbers = os.postAccountsAccountIdSipTrunkNumbers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAccountsAccountIdSipTrunkNumbers =
  os.deleteAccountsAccountIdSipTrunkNumbers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAccountsAccountIdSipTrunkSettings =
  os.patchAccountsAccountIdSipTrunkSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsAccountIdSipTrunkTrunks = os.getAccountsAccountIdSipTrunkTrunks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAccountsAccountIdSipTrunkTrunks = os.postAccountsAccountIdSipTrunkTrunks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAccountsAccountIdSipTrunkTrunksTrunkId =
  os.deleteAccountsAccountIdSipTrunkTrunksTrunkId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsAccountIdTrustedDomains = os.getAccountsAccountIdTrustedDomains.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAccountsAccountIdUsersUserIdAccount =
  os.putAccountsAccountIdUsersUserIdAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
