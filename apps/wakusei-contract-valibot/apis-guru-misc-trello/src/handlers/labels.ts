import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postLabels = os.postLabels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLabelsIdLabel = os.getLabelsIdLabel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putLabelsIdLabel = os.putLabelsIdLabel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteLabelsIdLabel = os.deleteLabelsIdLabel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLabelsIdLabelBoard = os.getLabelsIdLabelBoard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLabelsIdLabelBoardField = os.getLabelsIdLabelBoardField.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putLabelsIdLabelColor = os.putLabelsIdLabelColor.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putLabelsIdLabelName = os.putLabelsIdLabelName.handler(async ({ input }) => { throw new Error('Not implemented') })
