import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putDetectMitigationactionsTasksTaskIdCancel =
  os.putDetectMitigationactionsTasksTaskIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDetectMitigationactionsTasksTaskId =
  os.getDetectMitigationactionsTasksTaskId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDetectMitigationactionsTasksTaskId =
  os.putDetectMitigationactionsTasksTaskId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDetectMitigationactionsExecutions = os.getDetectMitigationactionsExecutions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDetectMitigationactionsTasksStartTimeEndTime =
  os.getDetectMitigationactionsTasksStartTimeEndTime.handler(async ({ input }) => { throw new Error('Not implemented') })
