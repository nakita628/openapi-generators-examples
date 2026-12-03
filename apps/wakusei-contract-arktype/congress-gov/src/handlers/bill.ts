import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBill = os.getBill.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBillCongress = os.getBillCongress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBillCongressBillType = os.getBillCongressBillType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBillCongressBillTypeBillNumber = os.getBillCongressBillTypeBillNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBillCongressBillTypeBillNumberActions =
  os.getBillCongressBillTypeBillNumberActions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBillCongressBillTypeBillNumberAmendments =
  os.getBillCongressBillTypeBillNumberAmendments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBillCongressBillTypeBillNumberCommittees =
  os.getBillCongressBillTypeBillNumberCommittees.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBillCongressBillTypeBillNumberCosponsors =
  os.getBillCongressBillTypeBillNumberCosponsors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBillCongressBillTypeBillNumberRelatedbills =
  os.getBillCongressBillTypeBillNumberRelatedbills.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBillCongressBillTypeBillNumberSubjects =
  os.getBillCongressBillTypeBillNumberSubjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBillCongressBillTypeBillNumberSummaries =
  os.getBillCongressBillTypeBillNumberSummaries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBillCongressBillTypeBillNumberText =
  os.getBillCongressBillTypeBillNumberText.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBillCongressBillTypeBillNumberTitles =
  os.getBillCongressBillTypeBillNumberTitles.handler(async ({ input }) => { throw new Error('Not implemented') })
