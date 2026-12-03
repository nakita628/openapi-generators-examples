import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInboxes = os.getInboxes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInboxes = os.postInboxes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInboxesInboxId = os.getInboxesInboxId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteInboxesInboxId = os.deleteInboxesInboxId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchInboxesInboxId = os.patchInboxesInboxId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInboxesInboxIdAgent = os.getInboxesInboxIdAgent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchInboxesInboxIdAgent = os.patchInboxesInboxIdAgent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInboxesInboxIdLabels = os.getInboxesInboxIdLabels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInboxesInboxIdLabels = os.postInboxesInboxIdLabels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteInboxesInboxIdLabelsLabelId = os.deleteInboxesInboxIdLabelsLabelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchInboxesInboxIdLabelsLabelId = os.patchInboxesInboxIdLabelsLabelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInboxesInboxIdThreads = os.getInboxesInboxIdThreads.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInboxesInboxIdThreadsSearch = os.getInboxesInboxIdThreadsSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInboxesInboxIdThreadsThreadId = os.getInboxesInboxIdThreadsThreadId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteInboxesInboxIdThreadsThreadId = os.deleteInboxesInboxIdThreadsThreadId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchInboxesInboxIdThreadsThreadId = os.patchInboxesInboxIdThreadsThreadId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postInboxesInboxIdThreadsThreadIdLabels =
  os.postInboxesInboxIdThreadsThreadIdLabels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putInboxesInboxIdThreadsThreadIdLabels =
  os.putInboxesInboxIdThreadsThreadIdLabels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteInboxesInboxIdThreadsThreadIdLabelsLabelId =
  os.deleteInboxesInboxIdThreadsThreadIdLabelsLabelId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInboxesInboxIdThreadsThreadIdEmails =
  os.getInboxesInboxIdThreadsThreadIdEmails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInboxesInboxIdThreadsThreadIdEmailsEmailId =
  os.getInboxesInboxIdThreadsThreadIdEmailsEmailId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInboxesInboxIdThreadsThreadIdEmailsEmailIdReply =
  os.postInboxesInboxIdThreadsThreadIdEmailsEmailIdReply.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInboxesInboxIdThreadsThreadIdEmailsEmailIdForward =
  os.postInboxesInboxIdThreadsThreadIdEmailsEmailIdForward.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInboxesInboxIdDrafts = os.getInboxesInboxIdDrafts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInboxesInboxIdDrafts = os.postInboxesInboxIdDrafts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInboxesInboxIdDraftsDraftId = os.getInboxesInboxIdDraftsDraftId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteInboxesInboxIdDraftsDraftId = os.deleteInboxesInboxIdDraftsDraftId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchInboxesInboxIdDraftsDraftId = os.patchInboxesInboxIdDraftsDraftId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postInboxesInboxIdDraftsDraftIdSend = os.postInboxesInboxIdDraftsDraftIdSend.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
