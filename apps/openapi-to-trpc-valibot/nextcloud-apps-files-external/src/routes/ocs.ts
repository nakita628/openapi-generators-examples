import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MountSchema, OCSMetaSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpAppsFilesExternalApiV1Mounts: t.procedure
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(MountSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
