import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ApiAppCreateRequestSchema,
  ApiAppGetResponseSchema,
  ApiAppListResponseSchema,
  SubOAuthSchema,
  SubOptionsSchema,
  SubWhiteLabelingOptionsSchema,
} from '../components'

const t = initTRPC.create()

export const apiAppRouter = t.router({
  postApiApp: t.procedure
    .input(ApiAppCreateRequestSchema)
    .output(ApiAppGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAppClientId: t.procedure
    .input(z.object({ client_id: z.string() }))
    .output(ApiAppGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAppClientId: t.procedure
    .input(
      z.object({
        client_id: z.string(),
        callback_url: z
          .string()
          .meta({ description: 'The URL at which the API App should receive event callbacks.' })
          .exactOptional(),
        custom_logo_file: z
          .file()
          .meta({
            description:
              'An image file to use as a custom logo in embedded contexts. (Only applies to some API plans)',
          })
          .exactOptional(),
        domains: z
          .array(z.string())
          .max(10)
          .meta({ description: 'The domain names the ApiApp will be associated with.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name you want to assign to the ApiApp.' })
          .exactOptional(),
        oauth: SubOAuthSchema.exactOptional(),
        options: SubOptionsSchema.exactOptional(),
        white_labeling_options: SubWhiteLabelingOptionsSchema.exactOptional(),
      }),
    )
    .output(ApiAppGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAppClientId: t.procedure.input(z.object({ client_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAppList: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        page_size: z.int().default(20).exactOptional(),
      }),
    )
    .output(ApiAppListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
