import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putAccessPreview = os.putAccessPreview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccessPreviewAccessPreviewIdAnalyzerArn =
  os.getAccessPreviewAccessPreviewIdAnalyzerArn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccessPreviewAccessPreviewId = os.postAccessPreviewAccessPreviewId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
