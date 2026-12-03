import { initTRPC } from '@trpc/server'
import { activitiesRouter } from './activities'
import { adminRouter } from './admin'
import { albumsRouter } from './albums'
import { apiKeysRouter } from './api-keys'
import { assetFilesRouter } from './asset-files'
import { assetsRouter } from './assets'
import { authRouter } from './auth'
import { clusterGroupsRouter } from './cluster-groups'
import { configRouter } from './config'
import { downloadRouter } from './download'
import { duplicatesRouter } from './duplicates'
import { facesRouter } from './faces'
import { jobsRouter } from './jobs'
import { librariesRouter } from './libraries'
import { mapRouter } from './map'
import { memoriesRouter } from './memories'
import { notificationsRouter } from './notifications'
import { oauthRouter } from './oauth'
import { partnersRouter } from './partners'
import { passkeysRouter } from './passkeys'
import { peopleRouter } from './people'
import { pluginsRouter } from './plugins'
import { publicRouter } from './public'
import { queuesRouter } from './queues'
import { searchRouter } from './search'
import { serverRouter } from './server'
import { sessionsRouter } from './sessions'
import { sharedLinksRouter } from './shared-links'
import { stacksRouter } from './stacks'
import { syncRouter } from './sync'
import { systemConfigRouter } from './system-config'
import { systemMetadataRouter } from './system-metadata'
import { tagsRouter } from './tags'
import { timelineRouter } from './timeline'
import { trashRouter } from './trash'
import { usersRouter } from './users'
import { viewRouter } from './view'
import { workflowsRouter } from './workflows'

const t = initTRPC.create()

export const appRouter = t.router({
  activities: activitiesRouter,
  admin: adminRouter,
  albums: albumsRouter,
  apiKeys: apiKeysRouter,
  assetFiles: assetFilesRouter,
  assets: assetsRouter,
  auth: authRouter,
  clusterGroups: clusterGroupsRouter,
  config: configRouter,
  download: downloadRouter,
  duplicates: duplicatesRouter,
  faces: facesRouter,
  jobs: jobsRouter,
  libraries: librariesRouter,
  map: mapRouter,
  memories: memoriesRouter,
  notifications: notificationsRouter,
  oauth: oauthRouter,
  partners: partnersRouter,
  passkeys: passkeysRouter,
  people: peopleRouter,
  plugins: pluginsRouter,
  public: publicRouter,
  queues: queuesRouter,
  search: searchRouter,
  server: serverRouter,
  sessions: sessionsRouter,
  sharedLinks: sharedLinksRouter,
  stacks: stacksRouter,
  sync: syncRouter,
  systemConfig: systemConfigRouter,
  systemMetadata: systemMetadataRouter,
  tags: tagsRouter,
  timeline: timelineRouter,
  trash: trashRouter,
  users: usersRouter,
  view: viewRouter,
  workflows: workflowsRouter,
})
