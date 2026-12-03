import { initTRPC } from '@trpc/server'
import { batchRouter } from './batch'
import { imagesRouter } from './images'
import { qrcodeRouter } from './qrcode'

const t = initTRPC.create()

export const appRouter = t.router({
  batch: batchRouter,
  images: imagesRouter,
  qrcode: qrcodeRouter,
})
