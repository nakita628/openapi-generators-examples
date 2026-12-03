import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getImage = os.getImage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getImageJpeg = os.getImageJpeg.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getImagePng = os.getImagePng.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getImageSvg = os.getImageSvg.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getImageWebp = os.getImageWebp.handler(async ({ input }) => { throw new Error('Not implemented') })
