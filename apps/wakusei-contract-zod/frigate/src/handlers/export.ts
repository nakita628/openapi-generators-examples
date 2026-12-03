import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postExportCameraNameStartStartTimeEndEndTime =
  os.postExportCameraNameStartStartTimeEndEndTime.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchExportEventIdRename = os.patchExportEventIdRename.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postExportCustomCameraNameStartStartTimeEndEndTime =
  os.postExportCustomCameraNameStartStartTimeEndEndTime.handler(async ({ input }) => { throw new Error('Not implemented') })
