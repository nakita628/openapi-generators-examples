import { initTRPC } from '@trpc/server'
import { appendChatMessageRouter } from './append-chat-message'
import { appendTextRouter } from './append-text'
import { checkTokenRouter } from './check-token'
import { copyPadRouter } from './copy-pad'
import { copyPadWithoutHistoryRouter } from './copy-pad-without-history'
import { createAuthorRouter } from './create-author'
import { createAuthorIfNotExistsForRouter } from './create-author-if-not-exists-for'
import { createDiffHTMLRouter } from './create-diff-html'
import { createGroupRouter } from './create-group'
import { createGroupIfNotExistsForRouter } from './create-group-if-not-exists-for'
import { createGroupPadRouter } from './create-group-pad'
import { createPadRouter } from './create-pad'
import { createSessionRouter } from './create-session'
import { deleteGroupRouter } from './delete-group'
import { deletePadRouter } from './delete-pad'
import { deleteSessionRouter } from './delete-session'
import { getAttributePoolRouter } from './get-attribute-pool'
import { getAuthorNameRouter } from './get-author-name'
import { getChatHeadRouter } from './get-chat-head'
import { getChatHistoryRouter } from './get-chat-history'
import { getHTMLRouter } from './get-html'
import { getLastEditedRouter } from './get-last-edited'
import { getPadIDRouter } from './get-pad-id'
import { getPublicStatusRouter } from './get-public-status'
import { getReadOnlyIDRouter } from './get-read-only-id'
import { getRevisionChangesetRouter } from './get-revision-changeset'
import { getRevisionsCountRouter } from './get-revisions-count'
import { getSavedRevisionsCountRouter } from './get-saved-revisions-count'
import { getSessionInfoRouter } from './get-session-info'
import { getStatsRouter } from './get-stats'
import { getTextRouter } from './get-text'
import { listAllGroupsRouter } from './list-all-groups'
import { listAllPadsRouter } from './list-all-pads'
import { listAuthorsOfPadRouter } from './list-authors-of-pad'
import { listPadsRouter } from './list-pads'
import { listPadsOfAuthorRouter } from './list-pads-of-author'
import { listSavedRevisionsRouter } from './list-saved-revisions'
import { listSessionsOfAuthorRouter } from './list-sessions-of-author'
import { listSessionsOfGroupRouter } from './list-sessions-of-group'
import { movePadRouter } from './move-pad'
import { padUsersRouter } from './pad-users'
import { padUsersCountRouter } from './pad-users-count'
import { restoreRevisionRouter } from './restore-revision'
import { saveRevisionRouter } from './save-revision'
import { sendClientsMessageRouter } from './send-clients-message'
import { setHTMLRouter } from './set-html'
import { setPublicStatusRouter } from './set-public-status'
import { setTextRouter } from './set-text'

const t = initTRPC.create()

export const appRouter = t.router({
  appendChatMessage: appendChatMessageRouter,
  appendText: appendTextRouter,
  checkToken: checkTokenRouter,
  copyPad: copyPadRouter,
  copyPadWithoutHistory: copyPadWithoutHistoryRouter,
  createAuthor: createAuthorRouter,
  createAuthorIfNotExistsFor: createAuthorIfNotExistsForRouter,
  createDiffHTML: createDiffHTMLRouter,
  createGroup: createGroupRouter,
  createGroupIfNotExistsFor: createGroupIfNotExistsForRouter,
  createGroupPad: createGroupPadRouter,
  createPad: createPadRouter,
  createSession: createSessionRouter,
  deleteGroup: deleteGroupRouter,
  deletePad: deletePadRouter,
  deleteSession: deleteSessionRouter,
  getAttributePool: getAttributePoolRouter,
  getAuthorName: getAuthorNameRouter,
  getChatHead: getChatHeadRouter,
  getChatHistory: getChatHistoryRouter,
  getHTML: getHTMLRouter,
  getLastEdited: getLastEditedRouter,
  getPadID: getPadIDRouter,
  getPublicStatus: getPublicStatusRouter,
  getReadOnlyID: getReadOnlyIDRouter,
  getRevisionChangeset: getRevisionChangesetRouter,
  getRevisionsCount: getRevisionsCountRouter,
  getSavedRevisionsCount: getSavedRevisionsCountRouter,
  getSessionInfo: getSessionInfoRouter,
  getStats: getStatsRouter,
  getText: getTextRouter,
  listAllGroups: listAllGroupsRouter,
  listAllPads: listAllPadsRouter,
  listAuthorsOfPad: listAuthorsOfPadRouter,
  listPads: listPadsRouter,
  listPadsOfAuthor: listPadsOfAuthorRouter,
  listSavedRevisions: listSavedRevisionsRouter,
  listSessionsOfAuthor: listSessionsOfAuthorRouter,
  listSessionsOfGroup: listSessionsOfGroupRouter,
  movePad: movePadRouter,
  padUsers: padUsersRouter,
  padUsersCount: padUsersCountRouter,
  restoreRevision: restoreRevisionRouter,
  saveRevision: saveRevisionRouter,
  sendClientsMessage: sendClientsMessageRouter,
  setHTML: setHTMLRouter,
  setPublicStatus: setPublicStatusRouter,
  setText: setTextRouter,
})
