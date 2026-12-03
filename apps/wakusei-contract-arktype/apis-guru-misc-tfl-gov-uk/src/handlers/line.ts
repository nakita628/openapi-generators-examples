import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLineMetaDisruptionCategories = os.getLineMetaDisruptionCategories.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getLineMetaModes = os.getLineMetaModes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLineMetaServiceTypes = os.getLineMetaServiceTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLineMetaSeverity = os.getLineMetaSeverity.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLineModeModes = os.getLineModeModes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLineModeModesDisruption = os.getLineModeModesDisruption.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getLineModeModesRoute = os.getLineModeModesRoute.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLineModeModesStatus = os.getLineModeModesStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLineRoute = os.getLineRoute.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLineSearchQuery = os.getLineSearchQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLineStatusSeverity = os.getLineStatusSeverity.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLineIds = os.getLineIds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLineIdsArrivalsStopPointId = os.getLineIdsArrivalsStopPointId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getLineIdsDisruption = os.getLineIdsDisruption.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLineIdsRoute = os.getLineIdsRoute.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLineIdsStatus = os.getLineIdsStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLineIdsStatusStartDateToEndDate = os.getLineIdsStatusStartDateToEndDate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getLineIdRouteSequenceDirection = os.getLineIdRouteSequenceDirection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getLineIdStopPoints = os.getLineIdStopPoints.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLineIdTimetableFromStopPointId = os.getLineIdTimetableFromStopPointId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getLineIdTimetableFromStopPointIdToToStopPointId =
  os.getLineIdTimetableFromStopPointIdToToStopPointId.handler(async ({ input }) => { throw new Error('Not implemented') })
