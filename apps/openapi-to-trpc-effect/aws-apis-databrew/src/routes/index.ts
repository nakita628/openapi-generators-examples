import { initTRPC } from '@trpc/server'
import { recipesRouter } from './recipes'
import { datasetsRouter } from './datasets'
import { profileJobsRouter } from './profile-jobs'
import { projectsRouter } from './projects'
import { recipeJobsRouter } from './recipe-jobs'
import { rulesetsRouter } from './rulesets'
import { schedulesRouter } from './schedules'
import { jobsRouter } from './jobs'
import { recipeVersionsNameRouter } from './recipe-versions-name'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({
  recipes: recipesRouter,
  datasets: datasetsRouter,
  profileJobs: profileJobsRouter,
  projects: projectsRouter,
  recipeJobs: recipeJobsRouter,
  rulesets: rulesetsRouter,
  schedules: schedulesRouter,
  jobs: jobsRouter,
  recipeVersionsName: recipeVersionsNameRouter,
  tags: tagsRouter,
})
