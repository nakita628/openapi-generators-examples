import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBrowser = os.getBrowser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBrowserCsv = os.getBrowserCsv.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBrowserViewsDetailsForClassName = os.getBrowserViewsDetailsForClassName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBrowserViewsDetailsForClassNameViewId =
  os.getBrowserViewsDetailsForClassNameViewId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBrowserViewsDetailsForClassNameViewId =
  os.postBrowserViewsDetailsForClassNameViewId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBrowserViewsForClassName = os.getBrowserViewsForClassName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBrowserViewsForClassName = os.postBrowserViewsForClassName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBrowserViewsViewId = os.getBrowserViewsViewId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBrowserViewsViewId = os.putBrowserViewsViewId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBrowserViewsViewId = os.deleteBrowserViewsViewId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBrowserViewsViewIdColumns = os.getBrowserViewsViewIdColumns.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putBrowserViewsViewIdColumns = os.putBrowserViewsViewIdColumns.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteBrowserViewsViewIdColumnsColumnName =
  os.deleteBrowserViewsViewIdColumnsColumnName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBrowserViewsViewIdColumnsColumnNameSettings =
  os.getBrowserViewsViewIdColumnsColumnNameSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBrowserViewsViewIdColumnsColumnNameSettings =
  os.putBrowserViewsViewIdColumnsColumnNameSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBrowserViewsViewIdFilter = os.getBrowserViewsViewIdFilter.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putBrowserViewsViewIdFilter = os.putBrowserViewsViewIdFilter.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putBrowserViewsViewIdFilterFilterProperty =
  os.putBrowserViewsViewIdFilterFilterProperty.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBrowserViewsViewIdOrder = os.getBrowserViewsViewIdOrder.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putBrowserViewsViewIdOrder = os.putBrowserViewsViewIdOrder.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBrowserViewsViewIdPermissions = os.getBrowserViewsViewIdPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putBrowserViewsViewIdPermissions = os.putBrowserViewsViewIdPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBrowserViewsViewIdSettings = os.getBrowserViewsViewIdSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putBrowserViewsViewIdSettings = os.putBrowserViewsViewIdSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBrowserViewsViewIdSettingsLocal = os.getBrowserViewsViewIdSettingsLocal.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putBrowserViewsViewIdSettingsLocal = os.putBrowserViewsViewIdSettingsLocal.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
