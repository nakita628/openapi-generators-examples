import { initTRPC } from '@trpc/server'
import { rootRouter } from './root'
import { actionsRouter } from './actions'
import { addonsRouter } from './addons'
import { citationsRouter } from './citations'
import { collectionsRouter } from './collections'
import { commentsRouter } from './comments'
import { draftRegistrationsRouter } from './draft-registrations'
import { filesRouter } from './files'
import { institutionsRouter } from './institutions'
import { licenseRouter } from './license'
import { licensesRouter } from './licenses'
import { logsRouter } from './logs'
import { nodesRouter } from './nodes'
import { preprintProvidersRouter } from './preprint-providers'
import { preprintsRouter } from './preprints'
import { registrationsRouter } from './registrations'
import { schemaResponsesRouter } from './schema-responses'
import { schemasRouter } from './schemas'
import { taxonomiesRouter } from './taxonomies'
import { usersRouter } from './users'
import { viewOnlyLinksRouter } from './view-only-links'
import { wikisRouter } from './wikis'

const t = initTRPC.create()

export const appRouter = t.router({
  root: rootRouter,
  actions: actionsRouter,
  addons: addonsRouter,
  citations: citationsRouter,
  collections: collectionsRouter,
  comments: commentsRouter,
  draftRegistrations: draftRegistrationsRouter,
  files: filesRouter,
  institutions: institutionsRouter,
  license: licenseRouter,
  licenses: licensesRouter,
  logs: logsRouter,
  nodes: nodesRouter,
  preprintProviders: preprintProvidersRouter,
  preprints: preprintsRouter,
  registrations: registrationsRouter,
  schemaResponses: schemaResponsesRouter,
  schemas: schemasRouter,
  taxonomies: taxonomiesRouter,
  users: usersRouter,
  viewOnlyLinks: viewOnlyLinksRouter,
  wikis: wikisRouter,
})
