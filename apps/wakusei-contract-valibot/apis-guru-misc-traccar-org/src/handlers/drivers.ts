import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDrivers = os.getDrivers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDrivers = os.postDrivers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDriversId = os.putDriversId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDriversId = os.deleteDriversId.handler(async ({ input }) => { throw new Error('Not implemented') })
