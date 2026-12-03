import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postMmeDisease = os.postMmeDisease.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMmeFly = os.postMmeFly.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMmeMouse = os.postMmeMouse.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMmeNematode = os.postMmeNematode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMmeZebrafish = os.postMmeZebrafish.handler(async ({ input }) => { throw new Error('Not implemented') })
