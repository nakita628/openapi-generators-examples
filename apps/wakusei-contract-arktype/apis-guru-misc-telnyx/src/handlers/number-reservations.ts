import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNumberReservations = os.getNumberReservations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNumberReservations = os.postNumberReservations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNumberReservationsNumberReservationId =
  os.getNumberReservationsNumberReservationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNumberReservationsNumberReservationIdActionsExtend =
  os.postNumberReservationsNumberReservationIdActionsExtend.handler(async ({ input }) => { throw new Error('Not implemented') })
