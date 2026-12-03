import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postBarcodeDecode = os.postBarcodeDecode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBarcodeDecodeTypes = os.getBarcodeDecodeTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBarcodeEncode = os.getBarcodeEncode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBarcodeEncodeTypes = os.getBarcodeEncodeTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
