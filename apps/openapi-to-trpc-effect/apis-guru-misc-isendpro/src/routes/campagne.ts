import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const campagneRouter = t.router({
  getCampagne: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          keyid: Schema.String,
          rapportCampagne: Schema.Literal('1'),
          date_deb: Schema.String,
          date_fin: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
