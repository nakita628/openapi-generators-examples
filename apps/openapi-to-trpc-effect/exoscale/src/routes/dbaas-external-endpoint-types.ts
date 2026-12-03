import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EnumExternalEndpointTypesSchema } from '../components'

const t = initTRPC.create()

export const dbaasExternalEndpointTypesRouter = t.router({
  getDbaasExternalEndpointTypes: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'endpoint-types': Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                type: Schema.optionalKey(EnumExternalEndpointTypesSchema),
                'service-types': Schema.optionalKey(Schema.Array(Schema.String)),
                title: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
