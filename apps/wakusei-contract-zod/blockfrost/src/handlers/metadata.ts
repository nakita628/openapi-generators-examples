import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMetadataTxsLabels = os.getMetadataTxsLabels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMetadataTxsLabelsLabel = os.getMetadataTxsLabelsLabel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMetadataTxsLabelsLabelCbor = os.getMetadataTxsLabelsLabelCbor.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
