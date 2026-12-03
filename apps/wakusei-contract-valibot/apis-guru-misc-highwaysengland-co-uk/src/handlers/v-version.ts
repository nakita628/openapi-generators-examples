import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getVVersionAreas = os.getVVersionAreas.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVVersionAreasAreaIds = os.getVVersionAreasAreaIds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVVersionQualityDaily = os.getVVersionQualityDaily.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVVersionQualityOverall = os.getVVersionQualityOverall.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getVVersionReportsReportType = os.getVVersionReportsReportType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getVVersionReportsStartDateToEndDateReportType =
  os.getVVersionReportsStartDateToEndDateReportType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVVersionSites = os.getVVersionSites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVVersionSitesSiteIds = os.getVVersionSitesSiteIds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVVersionSitetypes = os.getVVersionSitetypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVVersionSitetypesSiteTypeIdSites = os.getVVersionSitetypesSiteTypeIdSites.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
