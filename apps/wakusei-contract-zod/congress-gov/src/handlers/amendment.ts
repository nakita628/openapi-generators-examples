import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAmendment = os.getAmendment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAmendmentCongress = os.getAmendmentCongress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAmendmentCongressAmendmentType = os.getAmendmentCongressAmendmentType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAmendmentCongressAmendmentTypeAmendmentNumber =
  os.getAmendmentCongressAmendmentTypeAmendmentNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAmendmentCongressAmendmentTypeAmendmentNumberActions =
  os.getAmendmentCongressAmendmentTypeAmendmentNumberActions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAmendmentCongressAmendmentTypeAmendmentNumberCosponsors =
  os.getAmendmentCongressAmendmentTypeAmendmentNumberCosponsors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAmendmentCongressAmendmentTypeAmendmentNumberAmendments =
  os.getAmendmentCongressAmendmentTypeAmendmentNumberAmendments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAmendmentCongressAmendmentTypeAmendmentNumberText =
  os.getAmendmentCongressAmendmentTypeAmendmentNumberText.handler(async ({ input }) => { throw new Error('Not implemented') })
