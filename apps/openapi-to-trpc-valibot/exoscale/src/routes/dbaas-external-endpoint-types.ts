import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EnumExternalEndpointTypesSchema } from '../components'

const t = initTRPC.create()

export const dbaasExternalEndpointTypesRouter = t.router({
  getDbaasExternalEndpointTypes: t.procedure
    .output(
      v.partial(
        v.object({
          'endpoint-types': v.array(
            v.partial(
              v.object({
                type: EnumExternalEndpointTypesSchema,
                'service-types': v.array(v.string()),
                title: v.string(),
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
