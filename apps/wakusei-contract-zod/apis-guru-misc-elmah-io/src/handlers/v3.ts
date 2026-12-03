import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV3Deployments = os.getV3Deployments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV3Deployments = os.postV3Deployments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3DeploymentsId = os.getV3DeploymentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV3DeploymentsId = os.deleteV3DeploymentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV3HeartbeatsLogIdId = os.postV3HeartbeatsLogIdId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3Logs = os.getV3Logs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV3Logs = os.postV3Logs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3LogsId = os.getV3LogsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3LogsIdDiagnose = os.getV3LogsIdDiagnose.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV3LogsIdDisable = os.postV3LogsIdDisable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV3LogsIdEnable = os.postV3LogsIdEnable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3MessagesLogId = os.getV3MessagesLogId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV3MessagesLogId = os.postV3MessagesLogId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV3MessagesLogId = os.deleteV3MessagesLogId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV3MessagesLogIdBulk = os.postV3MessagesLogIdBulk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV3MessagesLogIdFix = os.postV3MessagesLogIdFix.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3MessagesLogIdId = os.getV3MessagesLogIdId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV3MessagesLogIdId = os.deleteV3MessagesLogIdId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV3MessagesLogIdIdFix = os.postV3MessagesLogIdIdFix.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV3MessagesLogIdIdHide = os.postV3MessagesLogIdIdHide.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV3SourcemapsLogId = os.postV3SourcemapsLogId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3Uptimechecks = os.getV3Uptimechecks.handler(async ({ input }) => { throw new Error('Not implemented') })
