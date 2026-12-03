import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { WarninglistIdSchema, WarninglistSchema } from '../components'

const t = initTRPC.create()

export const warninglistsRouter = t.router({
  getWarninglists: t.procedure
    .output(
      v.partial(
        v.object({
          Warninglists: v.array(v.partial(v.object({ Warninglist: WarninglistSchema }))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWarninglists: t.procedure
    .output(
      v.partial(
        v.object({
          Warninglists: v.array(v.partial(v.object({ Warninglist: WarninglistSchema }))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWarninglistsToggleEnable: t.procedure
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.pipe(v.string(), v.metadata({ examples: ['1 warninglist(s) disabled'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWarninglistsViewWarninglistId: t.procedure
    .input(v.object({ warninglistId: WarninglistIdSchema }))
    .output(v.partial(v.object({ Warninglist: WarninglistSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWarninglistsCheckValue: t.procedure
    .input(v.array(v.pipe(v.string(), v.metadata({ examples: ['10.128.0.2'] }))))
    .output(
      v.pipe(
        v.object({}),
        v.metadata({
          examples: [
            { '10.128.0.2': [{ id: '10', name: 'List of known Wikimedia address ranges' }] },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWarninglistsUpdate: t.procedure
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.nullable(v.boolean()),
          name: v.pipe(
            v.string(),
            v.metadata({ examples: ['Successfully updated 1 warninglists.'] }),
          ),
          message: v.pipe(
            v.string(),
            v.metadata({ examples: ['Successfully updated 1 warninglists.'] }),
          ),
          url: v.pipe(v.string(), v.metadata({ examples: ['/warninglists/update'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
