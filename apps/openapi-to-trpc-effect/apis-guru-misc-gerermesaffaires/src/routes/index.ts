import { initTRPC } from '@trpc/server'
import { boxRouter } from './box'
import { businessGroupsRouter } from './business-groups'
import { hubRouter } from './hub'
import { menusRouter } from './menus'
import { profileRouter } from './profile'
import { registrationRouter } from './registration'
import { sessionRouter } from './session'
import { spacesRouter } from './spaces'

const t = initTRPC.create()

export const appRouter = t.router({
  box: boxRouter,
  businessGroups: businessGroupsRouter,
  hub: hubRouter,
  menus: menusRouter,
  profile: profileRouter,
  registration: registrationRouter,
  session: sessionRouter,
  spaces: spacesRouter,
})
