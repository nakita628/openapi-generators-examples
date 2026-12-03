import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getVolumeCsiVolumeId = os.getVolumeCsiVolumeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVolumeCsiVolumeId = os.postVolumeCsiVolumeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteVolumeCsiVolumeId = os.deleteVolumeCsiVolumeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVolumeCsiVolumeIdAction = os.postVolumeCsiVolumeIdAction.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteVolumeCsiVolumeIdAction = os.deleteVolumeCsiVolumeIdAction.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
