import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OCSMetaSchema, SharedResourceSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpAppsProfileApiV1ResourcesUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(SharedResourceSchema) }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
