import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MetadataSchema, PortoutCommentSchema, PortoutDetailsSchema } from '../components'

const t = initTRPC.create()

export const portoutsRouter = t.router({
  getPortouts: t.procedure
    .input(
      z.object({
        'filter[carrier_name]': z.string().exactOptional(),
        'filter[spid]': z.string().exactOptional(),
        'filter[status]': z
          .enum(['pending', 'authorized', 'ported', 'rejected', 'rejected-pending', 'canceled'])
          .exactOptional(),
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(PortoutDetailsSchema).exactOptional(),
        meta: MetadataSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortoutsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: PortoutDetailsSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortoutsIdComments: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(
      z.object({
        data: z.array(PortoutCommentSchema).exactOptional(),
        meta: MetadataSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortoutsIdComments: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        body: z
          .string()
          .meta({ description: 'Comment to post on this portout request' })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: PortoutCommentSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPortoutsIdStatus: t.procedure
    .input(z.object({ id: z.uuid(), status: z.enum(['authorized', 'rejected']) }))
    .output(z.object({ data: PortoutDetailsSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
