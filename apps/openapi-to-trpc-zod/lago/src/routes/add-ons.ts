import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
      }),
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
    .input(z.object({ code: z.string().meta({ examples: ['setup_fee'] }) }))
    .output(AddOnSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAddOnsCode: t.procedure
    .input(
      z.object({
        code: z.string().meta({ examples: ['setup_fee'] }),
        add_on: AddOnBaseInputSchema,
      }),
    )
    .output(AddOnSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAddOnsCode: t.procedure
    .input(z.object({ code: z.string().meta({ examples: ['setup_fee'] }) }))
    .output(AddOnSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
