import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyInstanceCapacityReservationAttributes =
  os.getActionModifyInstanceCapacityReservationAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionModifyInstanceCapacityReservationAttributes =
  os.postActionModifyInstanceCapacityReservationAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
