import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOcsV2PhpAppsDashboardApiV1WidgetItems =
  os.getOcsV2PhpAppsDashboardApiV1WidgetItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOcsV2PhpAppsDashboardApiV2WidgetItems =
  os.getOcsV2PhpAppsDashboardApiV2WidgetItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOcsV2PhpAppsDashboardApiV1Widgets = os.getOcsV2PhpAppsDashboardApiV1Widgets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOcsV2PhpAppsDashboardApiV3Layout = os.getOcsV2PhpAppsDashboardApiV3Layout.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOcsV2PhpAppsDashboardApiV3Layout = os.postOcsV2PhpAppsDashboardApiV3Layout.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOcsV2PhpAppsDashboardApiV3Statuses =
  os.getOcsV2PhpAppsDashboardApiV3Statuses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOcsV2PhpAppsDashboardApiV3Statuses =
  os.postOcsV2PhpAppsDashboardApiV3Statuses.handler(async ({ input }) => { throw new Error('Not implemented') })
