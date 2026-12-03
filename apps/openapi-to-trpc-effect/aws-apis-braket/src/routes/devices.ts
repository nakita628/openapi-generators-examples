import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SearchDevicesFilterSchema, SearchDevicesResponseSchema } from '../components'

const t = initTRPC.create()

export const devicesRouter = t.router({
  postDevices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          filters: Schema.Array(SearchDevicesFilterSchema)
            .check(Schema.isMinLength(0), Schema.isMaxLength(10))
            .annotate({ description: 'The filter values to use to search for a device.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchDevicesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
