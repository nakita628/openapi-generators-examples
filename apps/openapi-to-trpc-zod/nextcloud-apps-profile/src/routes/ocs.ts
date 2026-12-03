import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OCSMetaSchema, SharedResourceSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpAppsProfileApiV1ResourcesUserId: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(
      z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(SharedResourceSchema) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
