import { initTRPC } from '@trpc/server'
import { achmeainsurancecontractsRouter } from './achmeainsurancecontracts'
import { aowDateRouter } from './aow-date'
import { applicationsRouter } from './applications'
import { chamberofcommerceRouter } from './chamberofcommerce'
import { datanewbusinessRouter } from './datanewbusiness'
import { locationservicesRouter } from './locationservices'
import { providersRouter } from './providers'
import { qwoaterRouter } from './qwoater'
import { rdwservicesRouter } from './rdwservices'
import { userRouter } from './user'
import { usersRouter } from './users'
import { wageprojectionRouter } from './wageprojection'

const t = initTRPC.create()

export const appRouter = t.router({
  achmeainsurancecontracts: achmeainsurancecontractsRouter,
  aowDate: aowDateRouter,
  applications: applicationsRouter,
  chamberofcommerce: chamberofcommerceRouter,
  datanewbusiness: datanewbusinessRouter,
  locationservices: locationservicesRouter,
  providers: providersRouter,
  qwoater: qwoaterRouter,
  rdwservices: rdwservicesRouter,
  user: userRouter,
  users: usersRouter,
  wageprojection: wageprojectionRouter,
})
