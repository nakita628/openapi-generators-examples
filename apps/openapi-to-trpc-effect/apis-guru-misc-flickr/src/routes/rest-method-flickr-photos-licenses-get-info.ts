import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StatSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrPhotosLicensesGetInfoRouter = t.router({
  getRestMethodFlickrPhotosLicensesGetInfo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          licenses: Schema.optionalKey(
            Schema.Struct({
              license: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    name: Schema.optionalKey(Schema.String),
                    url: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            }),
          ),
          stat: Schema.optionalKey(StatSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
