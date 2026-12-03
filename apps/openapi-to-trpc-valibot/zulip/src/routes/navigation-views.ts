import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { JsonSuccessBaseSchema, JsonSuccessSchema, NavigationViewSchema } from '../components'

const t = initTRPC.create()

export const navigationViewsRouter = t.router({
  getNavigationViews: t.procedure
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              navigation_views: v.pipe(
                v.array(NavigationViewSchema),
                v.description("An array of dictionaries containing the user's navigation views.\n"),
              ),
            }),
          ),
          v.metadata({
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
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNavigationViews: t.procedure
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(v.strictObject({ result: v.any(), msg: v.any() })),
          v.metadata({ examples: [{ result: 'success', msg: '' }] }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNavigationViewsFragment: t.procedure
    .input(v.object({ fragment: v.string() }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNavigationViewsFragment: t.procedure
    .input(v.object({ fragment: v.string() }))
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(v.strictObject({ result: v.any(), msg: v.any() })),
          v.metadata({ examples: [{ result: 'success', msg: '' }] }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
