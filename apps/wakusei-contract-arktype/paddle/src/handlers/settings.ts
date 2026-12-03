import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSettingsBalanceCurrency = os.getSettingsBalanceCurrency.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchSettingsBalanceCurrency = os.patchSettingsBalanceCurrency.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSettingsCheckoutFeatures = os.getSettingsCheckoutFeatures.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchSettingsCheckoutFeatures = os.patchSettingsCheckoutFeatures.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSettingsCheckoutPaymentMethods = os.getSettingsCheckoutPaymentMethods.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchSettingsCheckoutPaymentMethods = os.patchSettingsCheckoutPaymentMethods.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSettingsCheckoutRecovery = os.getSettingsCheckoutRecovery.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchSettingsCheckoutRecovery = os.patchSettingsCheckoutRecovery.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSettingsCheckoutStylesOverlay = os.getSettingsCheckoutStylesOverlay.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchSettingsCheckoutStylesOverlay = os.patchSettingsCheckoutStylesOverlay.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSettingsCheckoutUrl = os.getSettingsCheckoutUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSettingsCheckoutUrl = os.patchSettingsCheckoutUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSettingsCurrencyConversions = os.getSettingsCurrencyConversions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchSettingsCurrencyConversions = os.patchSettingsCurrencyConversions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSettingsStatementDescriptor = os.getSettingsStatementDescriptor.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchSettingsStatementDescriptor = os.patchSettingsStatementDescriptor.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSettingsTax = os.getSettingsTax.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSettingsTax = os.patchSettingsTax.handler(async ({ input }) => { throw new Error('Not implemented') })
