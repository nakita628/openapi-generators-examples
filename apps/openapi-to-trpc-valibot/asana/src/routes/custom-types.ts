import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CustomTypeResponseSchema, NextPageSchema } from '../components'

const t = initTRPC.create()

export const customTypesRouter = t.router({
  getCustomTypes: t.procedure
    .input(
      v.partial(
        v.object({
          project: v.string(),
          workspace: v.string(),
          opt_pretty: v.boolean(),
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          offset: v.string(),
          opt_fields: v.array(
            v.picklist([
              'asana_created_type_identifier',
              'name',
              'offset',
              'path',
              'status_options',
              'status_options.color',
              'status_options.completion_state',
              'status_options.enabled',
              'status_options.name',
              'uri',
            ]),
          ),
        }),
      ),
    )
    .output(
      v.partial(v.object({ data: v.array(CustomTypeResponseSchema), next_page: NextPageSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomTypesCustomTypeGid: t.procedure
    .input(
      v.object({
        custom_type_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'asana_created_type_identifier',
              'name',
              'status_options',
              'status_options.color',
              'status_options.completion_state',
              'status_options.enabled',
              'status_options.name',
            ]),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CustomTypeResponseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
