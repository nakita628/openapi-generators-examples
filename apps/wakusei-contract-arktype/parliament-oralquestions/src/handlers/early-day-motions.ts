import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEarlyDayMotionsList = os.getEarlyDayMotionsList.handler(async ({ input }) => { throw new Error('Not implemented') })
