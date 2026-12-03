import { initTRPC } from '@trpc/server'
import { channelsRouter } from './channels'
import { analyticsRouter } from './analytics'
import { bitsRouter } from './bits'
import { extensionsRouter } from './extensions'
import { channelPointsRouter } from './channel-points'
import { charityRouter } from './charity'
import { chatRouter } from './chat'
import { sharedChatRouter } from './shared-chat'
import { clipsRouter } from './clips'
import { videosRouter } from './videos'
import { eventsubRouter } from './eventsub'
import { contentClassificationLabelsRouter } from './content-classification-labels'
import { entitlementsRouter } from './entitlements'
import { gamesRouter } from './games'
import { goalsRouter } from './goals'
import { guestStarRouter } from './guest-star'
import { hypetrainRouter } from './hypetrain'
import { moderationRouter } from './moderation'
import { pollsRouter } from './polls'
import { predictionsRouter } from './predictions'
import { raidsRouter } from './raids'
import { scheduleRouter } from './schedule'
import { searchRouter } from './search'
import { streamsRouter } from './streams'
import { subscriptionsRouter } from './subscriptions'
import { tagsRouter } from './tags'
import { teamsRouter } from './teams'
import { usersRouter } from './users'
import { authorizationRouter } from './authorization'
import { whispersRouter } from './whispers'

const t = initTRPC.create()

export const appRouter = t.router({
  channels: channelsRouter,
  analytics: analyticsRouter,
  bits: bitsRouter,
  extensions: extensionsRouter,
  channelPoints: channelPointsRouter,
  charity: charityRouter,
  chat: chatRouter,
  sharedChat: sharedChatRouter,
  clips: clipsRouter,
  videos: videosRouter,
  eventsub: eventsubRouter,
  contentClassificationLabels: contentClassificationLabelsRouter,
  entitlements: entitlementsRouter,
  games: gamesRouter,
  goals: goalsRouter,
  guestStar: guestStarRouter,
  hypetrain: hypetrainRouter,
  moderation: moderationRouter,
  polls: pollsRouter,
  predictions: predictionsRouter,
  raids: raidsRouter,
  schedule: scheduleRouter,
  search: searchRouter,
  streams: streamsRouter,
  subscriptions: subscriptionsRouter,
  tags: tagsRouter,
  teams: teamsRouter,
  users: usersRouter,
  authorization: authorizationRouter,
  whispers: whispersRouter,
})
