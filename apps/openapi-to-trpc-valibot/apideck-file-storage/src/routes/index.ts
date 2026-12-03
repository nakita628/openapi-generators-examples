import { initTRPC } from '@trpc/server'
import { fileStorageRouter } from './file-storage'

const t = initTRPC.create()

export const appRouter = t.router({ fileStorage: fileStorageRouter })
