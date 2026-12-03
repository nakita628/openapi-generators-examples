import { initTRPC } from '@trpc/server'
import { signingProfilesRouter } from './signing-profiles'
import { signingJobsRouter } from './signing-jobs'
import { signingPlatformsRouter } from './signing-platforms'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({
  signingProfiles: signingProfilesRouter,
  signingJobs: signingJobsRouter,
  signingPlatforms: signingPlatformsRouter,
  tags: tagsRouter,
})
