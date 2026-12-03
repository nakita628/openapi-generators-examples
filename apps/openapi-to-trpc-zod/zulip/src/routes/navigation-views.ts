import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { JsonSuccessBaseSchema, JsonSuccessSchema, NavigationViewSchema } from '../components'

const t = initTRPC.create()

export const navigationViewsRouter = t.router({
  getNavigationViews: t.procedure
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            navigation_views: z
              .array(NavigationViewSchema)
              .meta({
                description: "An array of dictionaries containing the user's navigation views.\n",
              })
              .exactOptional(),
          })
          .meta({
            examples: [
              {
                result: 'success',
                msg: '',
                navigation_views: [
                  { fragment: 'narrow/is/alerted', is_pinned: false, name: 'Alert Words' },
                ],
              },
            ],
          }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNavigationViews: t.procedure
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({ result: z.any().exactOptional(), msg: z.any().exactOptional() })
          .meta({ examples: [{ result: 'success', msg: '' }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNavigationViewsFragment: t.procedure
    .input(z.object({ fragment: z.string() }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNavigationViewsFragment: t.procedure
    .input(z.object({ fragment: z.string() }))
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({ result: z.any().exactOptional(), msg: z.any().exactOptional() })
          .meta({ examples: [{ result: 'success', msg: '' }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
