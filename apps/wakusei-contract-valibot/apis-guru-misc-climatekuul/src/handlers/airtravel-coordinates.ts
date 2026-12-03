import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAirtravelCoordinates = os.postAirtravelCoordinates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAirtravelCoordinatesConfirmCarbonOffset =
  os.patchAirtravelCoordinatesConfirmCarbonOffset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAirtravelCoordinatesConfirmPayment =
  os.patchAirtravelCoordinatesConfirmPayment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAirtravelCoordinatesConfirmPlanting =
  os.patchAirtravelCoordinatesConfirmPlanting.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAirtravelCoordinatesConfirmTransaction =
  os.patchAirtravelCoordinatesConfirmTransaction.handler(async ({ input }) => { throw new Error('Not implemented') })
