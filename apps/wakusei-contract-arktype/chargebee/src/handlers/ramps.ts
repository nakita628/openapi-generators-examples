import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRampsRampId = os.getRampsRampId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRamps = os.getRamps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRampsRampIdUpdate = os.postRampsRampIdUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRampsRampIdDelete = os.postRampsRampIdDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
