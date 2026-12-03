import { initTRPC } from '@trpc/server'
import { describeAcceleratorOfferingsRouter } from './describe-accelerator-offerings'
import { describeAcceleratorTypesRouter } from './describe-accelerator-types'
import { describeAcceleratorsRouter } from './describe-accelerators'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({
  describeAcceleratorOfferings: describeAcceleratorOfferingsRouter,
  describeAcceleratorTypes: describeAcceleratorTypesRouter,
  describeAccelerators: describeAcceleratorsRouter,
  tags: tagsRouter,
})
