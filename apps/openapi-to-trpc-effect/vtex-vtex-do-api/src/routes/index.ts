import { initTRPC } from '@trpc/server'
import { notesRouter } from './notes'
import { tasksRouter } from './tasks'

const t = initTRPC.create()

export const appRouter = t.router({ notes: notesRouter, tasks: tasksRouter })
