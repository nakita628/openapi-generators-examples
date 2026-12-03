import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUserUserIdAvailableobservationheadings =
  os.getUserUserIdAvailableobservationheadings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserUserIdObservations = os.getUserUserIdObservations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserUserIdObservationsCode = os.getUserUserIdObservationsCode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserUserIdObservationsCodePatiententered =
  os.getUserUserIdObservationsCodePatiententered.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserUserIdPatiententeredobservationheadings =
  os.getUserUserIdPatiententeredobservationheadings.handler(async ({ input }) => { throw new Error('Not implemented') })
