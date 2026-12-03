import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CustomTypeResponseSchema, NextPageSchema } from '../components'

const t = initTRPC.create()

export const customTypesRouter = t.router({
  getCustomTypes: t.procedure
    .input(
      z.object({
        project: z.string().exactOptional(),
        workspace: z.string().exactOptional(),
        opt_pretty: z.boolean().exactOptional(),
        limit: z.int().min(1).max(100).exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(CustomTypeResponseSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomTypesCustomTypeGid: t.procedure
    .input(
      z.object({
        custom_type_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
              'asana_created_type_identifier',
              'name',
              'status_options',
              'status_options.color',
              'status_options.completion_state',
              'status_options.enabled',
              'status_options.name',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CustomTypeResponseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
