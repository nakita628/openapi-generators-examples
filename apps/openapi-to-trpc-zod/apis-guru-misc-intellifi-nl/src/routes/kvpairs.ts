import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  IdReadOnlySchema,
  KeyValuePairSchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
} from '../components'

const t = initTRPC.create()

export const kvpairsRouter = t.router({
  getKvpairs: t.procedure
    .input(
      z.object({
        after: z.iso.datetime({ offset: true }).exactOptional(),
        after_id: z.string().exactOptional(),
        before: z.string().exactOptional(),
        before_id: z.string().exactOptional(),
        from: z.string().exactOptional(),
        from_id: z.string().exactOptional(),
        id_only: z.boolean().default(false).exactOptional(),
        limit: z.int().default(100).exactOptional(),
        populate: z.string().exactOptional(),
        results_only: z.boolean().default(false).exactOptional(),
        select: z.string().exactOptional(),
        sort: z.string().default('-id').exactOptional(),
        until: z.string().exactOptional(),
        until_id: z.string().exactOptional(),
        timeout_s: z.number().exactOptional(),
        id: IdReadOnlySchema.exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        kv_key: z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        ResponseEnvelopeSchema,
        z.object({ results: z.array(KeyValuePairSchema).exactOptional() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKvpairs: t.procedure
    .input(KeyValuePairSchema)
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKvpairsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(KeyValuePairSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKvpairsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        kv_value: z
          .any()
          .nullable()
          .meta({ description: 'The value of the key value pair.', examples: ['all the bars'] })
          .exactOptional(),
      }),
    )
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKvpairsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
