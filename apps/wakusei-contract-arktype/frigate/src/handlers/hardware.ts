import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getHardwareProbe = os.getHardwareProbe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHardwareHwaccel = os.getHardwareHwaccel.handler(async ({ input }) => { throw new Error('Not implemented') })
