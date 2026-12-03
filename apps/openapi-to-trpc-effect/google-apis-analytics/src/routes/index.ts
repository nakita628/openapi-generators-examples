import { initTRPC } from '@trpc/server'
import { dataRouter } from './data'
import { managementRouter } from './management'
import { metadataRouter } from './metadata'
import { provisioningRouter } from './provisioning'
import { userDeletionRouter } from './user-deletion'

const t = initTRPC.create()

export const appRouter = t.router({
  data: dataRouter,
  management: managementRouter,
  metadata: metadataRouter,
  provisioning: provisioningRouter,
  userDeletion: userDeletionRouter,
})
