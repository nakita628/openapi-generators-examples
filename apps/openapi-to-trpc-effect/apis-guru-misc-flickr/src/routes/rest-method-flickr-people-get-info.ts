import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PersonSchema, StatSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrPeopleGetInfoRouter = t.router({
  getRestMethodFlickrPeopleGetInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String,
          user_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          person: Schema.optionalKey(PersonSchema),
          stat: Schema.optionalKey(StatSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
