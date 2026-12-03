import { initTRPC } from '@trpc/server'
import { discoursePostEventRouter } from './discourse-post-event'
import { adminRouter } from './admin'
import { categoriesJsonRouter } from './categories-json'
import { categoriesRouter } from './categories'
import { cRouter } from './c'
import { groupsRouter } from './groups'
import { groupsJsonRouter } from './groups-json'
import { invitesJsonRouter } from './invites-json'
import { invitesRouter } from './invites'
import { notificationsJsonRouter } from './notifications-json'
import { notificationsRouter } from './notifications'
import { postsJsonRouter } from './posts-json'
import { postsRouter } from './posts'
import { postActionsJsonRouter } from './post-actions-json'
import { topicsRouter } from './topics'
import { searchJsonRouter } from './search-json'
import { siteJsonRouter } from './site-json'
import { siteRouter } from './site'
import { tagGroupsJsonRouter } from './tag-groups-json'
import { tagGroupsRouter } from './tag-groups'
import { tagsJsonRouter } from './tags-json'
import { tagRouter } from './tag'
import { tRouter } from './t'
import { latestJsonRouter } from './latest-json'
import { topJsonRouter } from './top-json'
import { uploadsJsonRouter } from './uploads-json'
import { uploadsRouter } from './uploads'
import { userBadgesJsonRouter } from './user-badges-json'
import { userBadgesRouter } from './user-badges'
import { usersJsonRouter } from './users-json'
import { uRouter } from './u'
import { directoryItemsJsonRouter } from './directory-items-json'
import { userAvatarRouter } from './user-avatar'
import { userActionsJsonRouter } from './user-actions-json'
import { sessionRouter } from './session'
import { usersRouter } from './users'

const t = initTRPC.create()

export const appRouter = t.router({
  discoursePostEvent: discoursePostEventRouter,
  admin: adminRouter,
  categoriesJson: categoriesJsonRouter,
  categories: categoriesRouter,
  c: cRouter,
  groups: groupsRouter,
  groupsJson: groupsJsonRouter,
  invitesJson: invitesJsonRouter,
  invites: invitesRouter,
  notificationsJson: notificationsJsonRouter,
  notifications: notificationsRouter,
  postsJson: postsJsonRouter,
  posts: postsRouter,
  postActionsJson: postActionsJsonRouter,
  topics: topicsRouter,
  searchJson: searchJsonRouter,
  siteJson: siteJsonRouter,
  site: siteRouter,
  tagGroupsJson: tagGroupsJsonRouter,
  tagGroups: tagGroupsRouter,
  tagsJson: tagsJsonRouter,
  tag: tagRouter,
  t: tRouter,
  latestJson: latestJsonRouter,
  topJson: topJsonRouter,
  uploadsJson: uploadsJsonRouter,
  uploads: uploadsRouter,
  userBadgesJson: userBadgesJsonRouter,
  userBadges: userBadgesRouter,
  usersJson: usersJsonRouter,
  u: uRouter,
  directoryItemsJson: directoryItemsJsonRouter,
  userAvatar: userAvatarRouter,
  userActionsJson: userActionsJsonRouter,
  session: sessionRouter,
  users: usersRouter,
})
