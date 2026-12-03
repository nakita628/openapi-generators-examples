import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1alpha1CommentsAnalyze = os.postV1alpha1CommentsAnalyze.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1alpha1CommentsSuggestscore = os.postV1alpha1CommentsSuggestscore.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
