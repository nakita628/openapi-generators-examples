import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIconsSetTimeOfDayFirst = os.getIconsSetTimeOfDayFirst.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIconsSetTimeOfDayFirstSecond = os.getIconsSetTimeOfDayFirstSecond.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIcons = os.getIcons.handler(async ({ input }) => { throw new Error('Not implemented') })
