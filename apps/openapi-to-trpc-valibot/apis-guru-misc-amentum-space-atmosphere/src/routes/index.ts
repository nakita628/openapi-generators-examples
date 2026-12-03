import { initTRPC } from '@trpc/server'
import { jb2008Router } from './jb2008'
import { nrlmsise00Router } from './nrlmsise00'
import { wamIpeRouter } from './wam-ipe'

const t = initTRPC.create()

export const appRouter = t.router({
  jb2008: jb2008Router,
  nrlmsise00: nrlmsise00Router,
  wamIpe: wamIpeRouter,
})
