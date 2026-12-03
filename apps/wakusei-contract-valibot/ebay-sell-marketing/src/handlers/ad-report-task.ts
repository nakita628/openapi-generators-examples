import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAdReportTask = os.getAdReportTask.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdReportTask = os.postAdReportTask.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdReportTaskReportTaskId = os.getAdReportTaskReportTaskId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAdReportTaskReportTaskId = os.deleteAdReportTaskReportTaskId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
