import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStatutoryLeavesSummaryEmployeeID = os.getStatutoryLeavesSummaryEmployeeID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postStatutoryLeavesSick = os.postStatutoryLeavesSick.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatutoryLeavesSickStatutorySickLeaveID =
  os.getStatutoryLeavesSickStatutorySickLeaveID.handler(async ({ input }) => { throw new Error('Not implemented') })
