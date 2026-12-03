import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getHardwareReservationsId = os.getHardwareReservationsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postHardwareReservationsIdActivate = os.postHardwareReservationsIdActivate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postHardwareReservationsIdMove = os.postHardwareReservationsIdMove.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
