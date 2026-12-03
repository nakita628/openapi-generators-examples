import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const accountSupportedPlatformsJsonRouter = t.router({
  getAccountSupportedPlatformsJson: t.procedure
    .output(
      v.partial(
        v.object({
          result: v.partial(
            v.object({
              supported_platforms: v.array(
                v.partial(
                  v.object({
                    cart_id: v.string(),
                    cart_method: v.string(),
                    cart_name: v.string(),
                    cart_versions: v.string(),
                    params: v.partial(
                      v.object({
                        additional: v.array(
                          v.partial(v.object({ description: v.string(), name: v.string() })),
                        ),
                        required: v.array(
                          v.array(
                            v.partial(v.object({ description: v.string(), name: v.string() })),
                          ),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
