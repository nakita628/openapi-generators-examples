import { initTRPC } from '@trpc/server'
import { adminRouter } from './admin'
import { gitignoreRouter } from './gitignore'
import { labelRouter } from './label'
import { licensesRouter } from './licenses'
import { markdownRouter } from './markdown'
import { markupRouter } from './markup'
import { notificationsRouter } from './notifications'
import { orgRouter } from './org'
import { orgsRouter } from './orgs'
import { packagesRouter } from './packages'
import { reposRouter } from './repos'
import { repositoriesRouter } from './repositories'
import { searchRouter } from './search'
import { settingsRouter } from './settings'
import { signingKeyGpgRouter } from './signing-key-gpg'
import { signingKeyPubRouter } from './signing-key-pub'
import { teamsRouter } from './teams'
import { tokenRouter } from './token'
import { topicsRouter } from './topics'
import { userRouter } from './user'
import { usersRouter } from './users'
import { versionRouter } from './version'

const t = initTRPC.create()

export const appRouter = t.router({
  admin: adminRouter,
  gitignore: gitignoreRouter,
  label: labelRouter,
  licenses: licensesRouter,
  markdown: markdownRouter,
  markup: markupRouter,
  notifications: notificationsRouter,
  org: orgRouter,
  orgs: orgsRouter,
  packages: packagesRouter,
  repos: reposRouter,
  repositories: repositoriesRouter,
  search: searchRouter,
  settings: settingsRouter,
  signingKeyGpg: signingKeyGpgRouter,
  signingKeyPub: signingKeyPubRouter,
  teams: teamsRouter,
  token: tokenRouter,
  topics: topicsRouter,
  user: userRouter,
  users: usersRouter,
  version: versionRouter,
})
