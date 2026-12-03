import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const propertiesRouter = t.router({
  getPropertiesAccounts: t.procedure
    .output(
      v.intersect([
        v.pipe(
          v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
          v.description(
            'The basic response containing the unique ID of the request and the response status',
          ),
        ),
        v.object({
          data: v.array(
            v.pipe(
              v.object({
                group: v.optional(
                  v.pipe(
                    v.object({ id: v.string(), name: v.string() }),
                    v.description('Property group details'),
                  ),
                ),
                isComputed: v.boolean(),
                label: v.string(),
                name: v.string(),
              }),
              v.description('Properties details'),
            ),
          ),
        }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertiesUsers: t.procedure
    .output(
      v.intersect([
        v.pipe(
          v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
          v.description(
            'The basic response containing the unique ID of the request and the response status',
          ),
        ),
        v.object({
          data: v.array(
            v.pipe(
              v.object({
                group: v.optional(
                  v.pipe(
                    v.object({ id: v.string(), name: v.string() }),
                    v.description('Property group details'),
                  ),
                ),
                isComputed: v.boolean(),
                label: v.string(),
                name: v.string(),
              }),
              v.description('Properties details'),
            ),
          ),
        }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
