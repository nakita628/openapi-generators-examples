import { initTRPC } from '@trpc/server'
import { jsontoxmlRouter } from './jsontoxml'
import { xmltojsonRouter } from './xmltojson'

const t = initTRPC.create()

export const appRouter = t.router({ jsontoxml: jsontoxmlRouter, xmltojson: xmltojsonRouter })
