import { initTRPC } from '@trpc/server'
import { alternativeRouter } from './alternative'
import { gsiRouter } from './gsi'
import { meteringRouter } from './metering'
import { quittungRouter } from './quittung'
import { stromkontoRouter } from './stromkonto'
import { tariffRouter } from './tariff'
import { wimRouter } from './wim'

const t = initTRPC.create()

export const appRouter = t.router({
  alternative: alternativeRouter,
  gsi: gsiRouter,
  metering: meteringRouter,
  quittung: quittungRouter,
  stromkonto: stromkontoRouter,
  tariff: tariffRouter,
  wim: wimRouter,
})
