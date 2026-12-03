import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1beta1Alerts = os.getV1beta1Alerts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1AlertsAlertId = os.getV1beta1AlertsAlertId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1beta1AlertsAlertId = os.deleteV1beta1AlertsAlertId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1AlertsAlertIdFeedback = os.getV1beta1AlertsAlertIdFeedback.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1AlertsAlertIdFeedback = os.postV1beta1AlertsAlertIdFeedback.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1AlertsAlertIdMetadata = os.getV1beta1AlertsAlertIdMetadata.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1AlertsAlertIdUndelete = os.postV1beta1AlertsAlertIdUndelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1AlertsBatchDelete = os.postV1beta1AlertsBatchDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1AlertsBatchUndelete = os.postV1beta1AlertsBatchUndelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1Settings = os.getV1beta1Settings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1beta1Settings = os.patchV1beta1Settings.handler(async ({ input }) => { throw new Error('Not implemented') })
