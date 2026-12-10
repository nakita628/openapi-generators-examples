import { initTRPC } from '@trpc/server'
import { serverRouter } from './server'
import { capabilitiesRouter } from './capabilities'
import { openapiJsonRouter } from './openapi-json'
import { authRouter } from './auth'
import { tracksRouter } from './tracks'
import { openapiYamlRouter } from './openapi-yaml'

const t = initTRPC.create()

export const appRouter = t.router({
  server: serverRouter,
  capabilities: capabilitiesRouter,
  openapiJson: openapiJsonRouter,
  auth: authRouter,
  tracks: tracksRouter,
  openapiYaml: openapiYamlRouter,
})
