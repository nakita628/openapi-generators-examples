import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OCSMetaSchema, SharedResourceSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpAppsProfileApiV1ResourcesUserId: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(
      v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(SharedResourceSchema) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
