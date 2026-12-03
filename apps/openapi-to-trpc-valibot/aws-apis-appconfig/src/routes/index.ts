import { initTRPC } from '@trpc/server'
import { applicationsRouter } from './applications'
import { deploymentstrategiesRouter } from './deploymentstrategies'
import { extensionsRouter } from './extensions'
import { extensionassociationsRouter } from './extensionassociations'
import { deployementstrategiesRouter } from './deployementstrategies'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({
  applications: applicationsRouter,
  deploymentstrategies: deploymentstrategiesRouter,
  extensions: extensionsRouter,
  extensionassociations: extensionassociationsRouter,
  deployementstrategies: deployementstrategiesRouter,
  tags: tagsRouter,
})
