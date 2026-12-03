import { initTRPC } from '@trpc/server'
import { recordsFormatRouter } from './records-format'
import { recordsRouter } from './records'

const t = initTRPC.create()

export const appRouter = t.router({ recordsFormat: recordsFormatRouter, records: recordsRouter })
