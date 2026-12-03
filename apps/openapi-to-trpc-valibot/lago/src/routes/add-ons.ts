import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AddOnBaseInputSchema,
  AddOnCreateInputSchema,
  AddOnSchema,
  AddOnsPaginatedSchema,
} from '../components'

const t = initTRPC.create()

export const addOnsRouter = t.router({
  getAddOns: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
        }),
      ),
    )
    .output(AddOnsPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAddOns: t.procedure
    .input(AddOnCreateInputSchema)
    .output(AddOnSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAddOnsCode: t.procedure
    .input(v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['setup_fee'] })) }))
    .output(AddOnSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAddOnsCode: t.procedure
    .input(
      v.object({
        code: v.pipe(v.string(), v.metadata({ examples: ['setup_fee'] })),
        add_on: AddOnBaseInputSchema,
      }),
    )
    .output(AddOnSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAddOnsCode: t.procedure
    .input(v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['setup_fee'] })) }))
    .output(AddOnSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
