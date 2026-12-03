import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTransformTransformId = os.getTransformTransformId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTransformTransformId = os.putTransformTransformId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTransformTransformId = os.deleteTransformTransformId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTransformNodeStats = os.getTransformNodeStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTransform = os.getTransform.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTransformTransformIdStats = os.getTransformTransformIdStats.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTransformTransformIdPreview = os.getTransformTransformIdPreview.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransformTransformIdPreview = os.postTransformTransformIdPreview.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTransformPreview = os.getTransformPreview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransformPreview = os.postTransformPreview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransformTransformIdReset = os.postTransformTransformIdReset.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransformTransformIdScheduleNow = os.postTransformTransformIdScheduleNow.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransformSetUpgradeMode = os.postTransformSetUpgradeMode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransformTransformIdStart = os.postTransformTransformIdStart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransformTransformIdStop = os.postTransformTransformIdStop.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransformTransformIdUpdate = os.postTransformTransformIdUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransformUpgrade = os.postTransformUpgrade.handler(async ({ input }) => { throw new Error('Not implemented') })
