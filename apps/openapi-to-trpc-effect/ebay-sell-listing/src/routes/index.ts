import { initTRPC } from '@trpc/server'
import { itemDraftRouter } from './item-draft'

const t = initTRPC.create()

export const appRouter = t.router({ itemDraft: itemDraftRouter })
