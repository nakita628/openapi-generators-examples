import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postCards = os.postCards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCardsIdCard = os.getCardsIdCard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCardsIdCard = os.putCardsIdCard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCardsIdCard = os.deleteCardsIdCard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCardsIdCardActions = os.getCardsIdCardActions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCardsIdCardActionsComments = os.postCardsIdCardActionsComments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCardsIdCardActionsIdActionComments =
  os.putCardsIdCardActionsIdActionComments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCardsIdCardActionsIdActionComments =
  os.deleteCardsIdCardActionsIdActionComments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCardsIdCardAttachments = os.getCardsIdCardAttachments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCardsIdCardAttachments = os.postCardsIdCardAttachments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCardsIdCardAttachmentsIdAttachment =
  os.getCardsIdCardAttachmentsIdAttachment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCardsIdCardAttachmentsIdAttachment =
  os.deleteCardsIdCardAttachmentsIdAttachment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCardsIdCardBoard = os.getCardsIdCardBoard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCardsIdCardBoardField = os.getCardsIdCardBoardField.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCardsIdCardCheckItemStates = os.getCardsIdCardCheckItemStates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCardsIdCardChecklistIdChecklistCurrentCheckItemIdCheckItem =
  os.putCardsIdCardChecklistIdChecklistCurrentCheckItemIdCheckItem.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCardsIdCardChecklistIdChecklistCheckItem =
  os.postCardsIdCardChecklistIdChecklistCheckItem.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCardsIdCardChecklistIdChecklistCheckItemIdCheckItem =
  os.deleteCardsIdCardChecklistIdChecklistCheckItemIdCheckItem.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCardsIdCardChecklistIdChecklistCheckItemIdCheckItemConvertToCard =
  os.postCardsIdCardChecklistIdChecklistCheckItemIdCheckItemConvertToCard.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemName =
  os.putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemPos =
  os.putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemPos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemState =
  os.putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemState.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCardsIdCardChecklists = os.getCardsIdCardChecklists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCardsIdCardChecklists = os.postCardsIdCardChecklists.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCardsIdCardChecklistsIdChecklist =
  os.deleteCardsIdCardChecklistsIdChecklist.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCardsIdCardClosed = os.putCardsIdCardClosed.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCardsIdCardDesc = os.putCardsIdCardDesc.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCardsIdCardDue = os.putCardsIdCardDue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCardsIdCardIdAttachmentCover = os.putCardsIdCardIdAttachmentCover.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCardsIdCardIdBoard = os.putCardsIdCardIdBoard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCardsIdCardIdLabels = os.postCardsIdCardIdLabels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCardsIdCardIdLabelsIdLabel = os.deleteCardsIdCardIdLabelsIdLabel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCardsIdCardIdList = os.putCardsIdCardIdList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCardsIdCardIdMembers = os.postCardsIdCardIdMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCardsIdCardIdMembers = os.putCardsIdCardIdMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCardsIdCardIdMembersIdMember = os.deleteCardsIdCardIdMembersIdMember.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCardsIdCardLabels = os.postCardsIdCardLabels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCardsIdCardLabels = os.putCardsIdCardLabels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCardsIdCardLabelsColor = os.deleteCardsIdCardLabelsColor.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCardsIdCardList = os.getCardsIdCardList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCardsIdCardListField = os.getCardsIdCardListField.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCardsIdCardMarkAssociatedNotificationsRead =
  os.postCardsIdCardMarkAssociatedNotificationsRead.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCardsIdCardMembers = os.getCardsIdCardMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCardsIdCardMembersVoted = os.getCardsIdCardMembersVoted.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCardsIdCardMembersVoted = os.postCardsIdCardMembersVoted.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCardsIdCardMembersVotedIdMember =
  os.deleteCardsIdCardMembersVotedIdMember.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCardsIdCardName = os.putCardsIdCardName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCardsIdCardPos = os.putCardsIdCardPos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCardsIdCardStickers = os.getCardsIdCardStickers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCardsIdCardStickers = os.postCardsIdCardStickers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCardsIdCardStickersIdSticker = os.getCardsIdCardStickersIdSticker.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCardsIdCardStickersIdSticker = os.putCardsIdCardStickersIdSticker.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCardsIdCardStickersIdSticker = os.deleteCardsIdCardStickersIdSticker.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCardsIdCardSubscribed = os.putCardsIdCardSubscribed.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCardsIdCardField = os.getCardsIdCardField.handler(async ({ input }) => { throw new Error('Not implemented') })
