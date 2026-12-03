import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postCrmExports202609ExportAsync = os.postCrmExports202609ExportAsync.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCrmExports202609ExportAsyncTasksTaskIdStatus =
  os.getCrmExports202609ExportAsyncTasksTaskIdStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCrmExports202609ExportExportId = os.getCrmExports202609ExportExportId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
