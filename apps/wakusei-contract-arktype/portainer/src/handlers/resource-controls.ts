import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postResourceControls = os.postResourceControls.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putResourceControlsId = os.putResourceControlsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteResourceControlsId = os.deleteResourceControlsId.handler(async ({ input }) => { throw new Error('Not implemented') })
