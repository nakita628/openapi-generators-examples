import { initTRPC } from '@trpc/server'
import { rootRouter } from './root'
import { messengerRouter } from './messenger'
import { viberServiceMsgRouter } from './viber-service-msg'
import { whatsappRouter } from './whatsapp'

const t = initTRPC.create()

export const appRouter = t.router({
  root: rootRouter,
  messenger: messengerRouter,
  viberServiceMsg: viberServiceMsgRouter,
  whatsapp: whatsappRouter,
})
