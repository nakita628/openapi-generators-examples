import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLabelGroups = os.getLabelGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLabelGroups = os.postLabelGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLabelGroupsGroupId = os.getLabelGroupsGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteLabelGroupsGroupId = os.deleteLabelGroupsGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchLabelGroupsGroupId = os.patchLabelGroupsGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLabelGroupsGroupIdLabels = os.getLabelGroupsGroupIdLabels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postLabelGroupsGroupIdLabels = os.postLabelGroupsGroupIdLabels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteLabelGroupsGroupIdLabelsLabelId =
  os.deleteLabelGroupsGroupIdLabelsLabelId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchLabelGroupsGroupIdLabelsLabelId = os.patchLabelGroupsGroupIdLabelsLabelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
