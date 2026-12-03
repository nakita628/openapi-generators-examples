import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ client_id: v.string() }))
    .output(ApiAppGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAppClientId: t.procedure
    .input(
      v.object({
        client_id: v.string(),
        callback_url: v.optional(
          v.pipe(
            v.string(),
            v.description('The URL at which the API App should receive event callbacks.'),
          ),
        ),
        custom_logo_file: v.optional(
          v.pipe(
            v.file(),
            v.description(
              'An image file to use as a custom logo in embedded contexts. (Only applies to some API plans)',
            ),
          ),
        ),
        domains: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.maxLength(10)),
            v.description('The domain names the ApiApp will be associated with.'),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('The name you want to assign to the ApiApp.')),
        ),
        oauth: v.optional(SubOAuthSchema),
        options: v.optional(SubOptionsSchema),
        white_labeling_options: v.optional(SubWhiteLabelingOptionsSchema),
      }),
    )
    .output(ApiAppGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAppClientId: t.procedure.input(v.object({ client_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAppList: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        page_size: v.optional(v.pipe(v.number(), v.integer()), 20),
      }),
    )
    .output(ApiAppListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
