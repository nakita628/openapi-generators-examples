import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStyleCustomCss = os.getStyleCustomCss.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStyleCustomCss = os.postStyleCustomCss.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStyleLogoPng = os.getStyleLogoPng.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStyleLogoPng = os.postStyleLogoPng.handler(async ({ input }) => { throw new Error('Not implemented') })
