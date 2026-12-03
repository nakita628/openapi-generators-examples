import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MountSchema, OCSMetaSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpAppsFilesExternalApiV1Mounts: t.procedure
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(MountSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
