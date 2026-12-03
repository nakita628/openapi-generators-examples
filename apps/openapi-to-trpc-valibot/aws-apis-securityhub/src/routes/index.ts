import { initTRPC } from '@trpc/server'
import { administratorRouter } from './administrator'
import { masterRouter } from './master'
import { standardsRouter } from './standards'
import { securityControlsRouter } from './security-controls'
import { associationsRouter } from './associations'
import { findingsRouter } from './findings'
import { actionTargetsRouter } from './action-targets'
import { findingAggregatorRouter } from './finding-aggregator'
import { insightsRouter } from './insights'
import { membersRouter } from './members'
import { invitationsRouter } from './invitations'
import { accountsRouter } from './accounts'
import { organizationRouter } from './organization'
import { productsRouter } from './products'
import { productSubscriptionsRouter } from './product-subscriptions'
import { associationsSecurityControlIdRouter } from './associations-security-control-id'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({
  administrator: administratorRouter,
  master: masterRouter,
  standards: standardsRouter,
  securityControls: securityControlsRouter,
  associations: associationsRouter,
  findings: findingsRouter,
  actionTargets: actionTargetsRouter,
  findingAggregator: findingAggregatorRouter,
  insights: insightsRouter,
  members: membersRouter,
  invitations: invitationsRouter,
  accounts: accountsRouter,
  organization: organizationRouter,
  products: productsRouter,
  productSubscriptions: productSubscriptionsRouter,
  associationsSecurityControlId: associationsSecurityControlIdRouter,
  tags: tagsRouter,
})
