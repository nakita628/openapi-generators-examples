import { initTRPC } from '@trpc/server'
import { rootRouter } from './root'
import { announcementsRouter } from './announcements'
import { areacodesRouter } from './areacodes'
import { billingRouter } from './billing'
import { callsRouter } from './calls'
import { chargesRouter } from './charges'
import { contactsRouter } from './contacts'
import { customersRouter } from './customers'
import { faxesRouter } from './faxes'
import { hostedRouter } from './hosted'
import { ipAddressRouter } from './ip-address'
import { mobileRouter } from './mobile'
import { numbersRouter } from './numbers'
import { partnersRouter } from './partners'
import { portingRouter } from './porting'
import { serviceStatusRouter } from './service-status'
import { sipRouter } from './sip'
import { smsRouter } from './sms'
import { supportRouter } from './support'
import { topupsRouter } from './topups'

const t = initTRPC.create()

export const appRouter = t.router({
  root: rootRouter,
  announcements: announcementsRouter,
  areacodes: areacodesRouter,
  billing: billingRouter,
  calls: callsRouter,
  charges: chargesRouter,
  contacts: contactsRouter,
  customers: customersRouter,
  faxes: faxesRouter,
  hosted: hostedRouter,
  ipAddress: ipAddressRouter,
  mobile: mobileRouter,
  numbers: numbersRouter,
  partners: partnersRouter,
  porting: portingRouter,
  serviceStatus: serviceStatusRouter,
  sip: sipRouter,
  sms: smsRouter,
  support: supportRouter,
  topups: topupsRouter,
})
