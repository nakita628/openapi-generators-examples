import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWeapon = os.getWeapon.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWeaponSearch = os.getWeaponSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWeaponSearch = os.postWeaponSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
