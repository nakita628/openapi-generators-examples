import { initTRPC } from '@trpc/server'
import { apiKeysRouter } from './api-keys'
import { batchesRouter } from './batches'
import { bgpRouter } from './bgp'
import { bgpDynamicNeighborsRouter } from './bgp-dynamic-neighbors'
import { capacityRouter } from './capacity'
import { connectionsRouter } from './connections'
import { devicesRouter } from './devices'
import { emailsRouter } from './emails'
import { eventsRouter } from './events'
import { facilitiesRouter } from './facilities'
import { hardwareReservationsRouter } from './hardware-reservations'
import { incidentsRouter } from './incidents'
import { invitationsRouter } from './invitations'
import { invoicesRouter } from './invoices'
import { ipsRouter } from './ips'
import { licensesRouter } from './licenses'
import { locationsRouter } from './locations'
import { marketRouter } from './market'
import { membershipsRouter } from './memberships'
import { metalGatewaysRouter } from './metal-gateways'
import { operatingSystemVersionsRouter } from './operating-system-versions'
import { operatingSystemsRouter } from './operating-systems'
import { organizationsRouter } from './organizations'
import { paymentMethodsRouter } from './payment-methods'
import { plansRouter } from './plans'
import { portsRouter } from './ports'
import { projectsRouter } from './projects'
import { resetPasswordRouter } from './reset-password'
import { routesRouter } from './routes'
import { spotMarketRequestsRouter } from './spot-market-requests'
import { sshKeysRouter } from './ssh-keys'
import { supportRequestsRouter } from './support-requests'
import { transfersRouter } from './transfers'
import { userRouter } from './user'
import { userdataRouter } from './userdata'
import { usersRouter } from './users'
import { verifyEmailRouter } from './verify-email'
import { virtualCircuitsRouter } from './virtual-circuits'
import { virtualNetworksRouter } from './virtual-networks'
import { vrfsRouter } from './vrfs'

const t = initTRPC.create()

export const appRouter = t.router({
  apiKeys: apiKeysRouter,
  batches: batchesRouter,
  bgp: bgpRouter,
  bgpDynamicNeighbors: bgpDynamicNeighborsRouter,
  capacity: capacityRouter,
  connections: connectionsRouter,
  devices: devicesRouter,
  emails: emailsRouter,
  events: eventsRouter,
  facilities: facilitiesRouter,
  hardwareReservations: hardwareReservationsRouter,
  incidents: incidentsRouter,
  invitations: invitationsRouter,
  invoices: invoicesRouter,
  ips: ipsRouter,
  licenses: licensesRouter,
  locations: locationsRouter,
  market: marketRouter,
  memberships: membershipsRouter,
  metalGateways: metalGatewaysRouter,
  operatingSystemVersions: operatingSystemVersionsRouter,
  operatingSystems: operatingSystemsRouter,
  organizations: organizationsRouter,
  paymentMethods: paymentMethodsRouter,
  plans: plansRouter,
  ports: portsRouter,
  projects: projectsRouter,
  resetPassword: resetPasswordRouter,
  routes: routesRouter,
  spotMarketRequests: spotMarketRequestsRouter,
  sshKeys: sshKeysRouter,
  supportRequests: supportRequestsRouter,
  transfers: transfersRouter,
  user: userRouter,
  userdata: userdataRouter,
  users: usersRouter,
  verifyEmail: verifyEmailRouter,
  virtualCircuits: virtualCircuitsRouter,
  virtualNetworks: virtualNetworksRouter,
  vrfs: vrfsRouter,
})
