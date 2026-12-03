import { initTRPC } from '@trpc/server'
import { addStickerToSetRouter } from './add-sticker-to-set'
import { answerCallbackQueryRouter } from './answer-callback-query'
import { answerInlineQueryRouter } from './answer-inline-query'
import { answerPreCheckoutQueryRouter } from './answer-pre-checkout-query'
import { answerShippingQueryRouter } from './answer-shipping-query'
import { closeRouter } from './close'
import { copyMessageRouter } from './copy-message'
import { createNewStickerSetRouter } from './create-new-sticker-set'
import { deleteChatPhotoRouter } from './delete-chat-photo'
import { deleteChatStickerSetRouter } from './delete-chat-sticker-set'
import { deleteMessageRouter } from './delete-message'
import { deleteStickerFromSetRouter } from './delete-sticker-from-set'
import { deleteWebhookRouter } from './delete-webhook'
import { editMessageCaptionRouter } from './edit-message-caption'
import { editMessageLiveLocationRouter } from './edit-message-live-location'
import { editMessageMediaRouter } from './edit-message-media'
import { editMessageReplyMarkupRouter } from './edit-message-reply-markup'
import { editMessageTextRouter } from './edit-message-text'
import { exportChatInviteLinkRouter } from './export-chat-invite-link'
import { forwardMessageRouter } from './forward-message'
import { getChatRouter } from './get-chat'
import { getChatAdministratorsRouter } from './get-chat-administrators'
import { getChatMemberRouter } from './get-chat-member'
import { getChatMembersCountRouter } from './get-chat-members-count'
import { getFileRouter } from './get-file'
import { getGameHighScoresRouter } from './get-game-high-scores'
import { getMeRouter } from './get-me'
import { getMyCommandsRouter } from './get-my-commands'
import { getStickerSetRouter } from './get-sticker-set'
import { getUpdatesRouter } from './get-updates'
import { getUserProfilePhotosRouter } from './get-user-profile-photos'
import { getWebhookInfoRouter } from './get-webhook-info'
import { kickChatMemberRouter } from './kick-chat-member'
import { leaveChatRouter } from './leave-chat'
import { logOutRouter } from './log-out'
import { pinChatMessageRouter } from './pin-chat-message'
import { promoteChatMemberRouter } from './promote-chat-member'
import { restrictChatMemberRouter } from './restrict-chat-member'
import { sendAnimationRouter } from './send-animation'
import { sendAudioRouter } from './send-audio'
import { sendChatActionRouter } from './send-chat-action'
import { sendContactRouter } from './send-contact'
import { sendDiceRouter } from './send-dice'
import { sendDocumentRouter } from './send-document'
import { sendGameRouter } from './send-game'
import { sendInvoiceRouter } from './send-invoice'
import { sendLocationRouter } from './send-location'
import { sendMediaGroupRouter } from './send-media-group'
import { sendMessageRouter } from './send-message'
import { sendPhotoRouter } from './send-photo'
import { sendPollRouter } from './send-poll'
import { sendStickerRouter } from './send-sticker'
import { sendVenueRouter } from './send-venue'
import { sendVideoRouter } from './send-video'
import { sendVideoNoteRouter } from './send-video-note'
import { sendVoiceRouter } from './send-voice'
import { setChatAdministratorCustomTitleRouter } from './set-chat-administrator-custom-title'
import { setChatDescriptionRouter } from './set-chat-description'
import { setChatPermissionsRouter } from './set-chat-permissions'
import { setChatPhotoRouter } from './set-chat-photo'
import { setChatStickerSetRouter } from './set-chat-sticker-set'
import { setChatTitleRouter } from './set-chat-title'
import { setGameScoreRouter } from './set-game-score'
import { setMyCommandsRouter } from './set-my-commands'
import { setPassportDataErrorsRouter } from './set-passport-data-errors'
import { setStickerPositionInSetRouter } from './set-sticker-position-in-set'
import { setStickerSetThumbRouter } from './set-sticker-set-thumb'
import { setWebhookRouter } from './set-webhook'
import { stopMessageLiveLocationRouter } from './stop-message-live-location'
import { stopPollRouter } from './stop-poll'
import { unbanChatMemberRouter } from './unban-chat-member'
import { unpinAllChatMessagesRouter } from './unpin-all-chat-messages'
import { unpinChatMessageRouter } from './unpin-chat-message'
import { uploadStickerFileRouter } from './upload-sticker-file'

const t = initTRPC.create()

export const appRouter = t.router({
  addStickerToSet: addStickerToSetRouter,
  answerCallbackQuery: answerCallbackQueryRouter,
  answerInlineQuery: answerInlineQueryRouter,
  answerPreCheckoutQuery: answerPreCheckoutQueryRouter,
  answerShippingQuery: answerShippingQueryRouter,
  close: closeRouter,
  copyMessage: copyMessageRouter,
  createNewStickerSet: createNewStickerSetRouter,
  deleteChatPhoto: deleteChatPhotoRouter,
  deleteChatStickerSet: deleteChatStickerSetRouter,
  deleteMessage: deleteMessageRouter,
  deleteStickerFromSet: deleteStickerFromSetRouter,
  deleteWebhook: deleteWebhookRouter,
  editMessageCaption: editMessageCaptionRouter,
  editMessageLiveLocation: editMessageLiveLocationRouter,
  editMessageMedia: editMessageMediaRouter,
  editMessageReplyMarkup: editMessageReplyMarkupRouter,
  editMessageText: editMessageTextRouter,
  exportChatInviteLink: exportChatInviteLinkRouter,
  forwardMessage: forwardMessageRouter,
  getChat: getChatRouter,
  getChatAdministrators: getChatAdministratorsRouter,
  getChatMember: getChatMemberRouter,
  getChatMembersCount: getChatMembersCountRouter,
  getFile: getFileRouter,
  getGameHighScores: getGameHighScoresRouter,
  getMe: getMeRouter,
  getMyCommands: getMyCommandsRouter,
  getStickerSet: getStickerSetRouter,
  getUpdates: getUpdatesRouter,
  getUserProfilePhotos: getUserProfilePhotosRouter,
  getWebhookInfo: getWebhookInfoRouter,
  kickChatMember: kickChatMemberRouter,
  leaveChat: leaveChatRouter,
  logOut: logOutRouter,
  pinChatMessage: pinChatMessageRouter,
  promoteChatMember: promoteChatMemberRouter,
  restrictChatMember: restrictChatMemberRouter,
  sendAnimation: sendAnimationRouter,
  sendAudio: sendAudioRouter,
  sendChatAction: sendChatActionRouter,
  sendContact: sendContactRouter,
  sendDice: sendDiceRouter,
  sendDocument: sendDocumentRouter,
  sendGame: sendGameRouter,
  sendInvoice: sendInvoiceRouter,
  sendLocation: sendLocationRouter,
  sendMediaGroup: sendMediaGroupRouter,
  sendMessage: sendMessageRouter,
  sendPhoto: sendPhotoRouter,
  sendPoll: sendPollRouter,
  sendSticker: sendStickerRouter,
  sendVenue: sendVenueRouter,
  sendVideo: sendVideoRouter,
  sendVideoNote: sendVideoNoteRouter,
  sendVoice: sendVoiceRouter,
  setChatAdministratorCustomTitle: setChatAdministratorCustomTitleRouter,
  setChatDescription: setChatDescriptionRouter,
  setChatPermissions: setChatPermissionsRouter,
  setChatPhoto: setChatPhotoRouter,
  setChatStickerSet: setChatStickerSetRouter,
  setChatTitle: setChatTitleRouter,
  setGameScore: setGameScoreRouter,
  setMyCommands: setMyCommandsRouter,
  setPassportDataErrors: setPassportDataErrorsRouter,
  setStickerPositionInSet: setStickerPositionInSetRouter,
  setStickerSetThumb: setStickerSetThumbRouter,
  setWebhook: setWebhookRouter,
  stopMessageLiveLocation: stopMessageLiveLocationRouter,
  stopPoll: stopPollRouter,
  unbanChatMember: unbanChatMemberRouter,
  unpinAllChatMessages: unpinAllChatMessagesRouter,
  unpinChatMessage: unpinChatMessageRouter,
  uploadStickerFile: uploadStickerFileRouter,
})
