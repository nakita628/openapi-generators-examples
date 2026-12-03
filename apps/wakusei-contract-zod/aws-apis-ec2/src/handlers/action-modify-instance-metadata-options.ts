import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyInstanceMetadataOptions =
  os.getActionModifyInstanceMetadataOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionModifyInstanceMetadataOptions =
  os.postActionModifyInstanceMetadataOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
