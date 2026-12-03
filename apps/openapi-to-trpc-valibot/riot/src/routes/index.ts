import { initTRPC } from '@trpc/server'
import { riotRouter } from './riot'
import { lolRouter } from './lol'
import { lorRouter } from './lor'
import { riftboundRouter } from './riftbound'
import { tftRouter } from './tft'
import { valRouter } from './val'

const t = initTRPC.create()

export const appRouter = t.router({
  riot: riotRouter,
  lol: lolRouter,
  lor: lorRouter,
  riftbound: riftboundRouter,
  tft: tftRouter,
  val: valRouter,
})
